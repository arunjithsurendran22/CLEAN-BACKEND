import { Types } from 'mongoose';
import OrderEntity from '../../../entities/order/order-entity';
import { OrderStatus, PaymentStatus } from '../../../frameworks/database/mongodb/models/order/order-model';
import ERROR from '../../../frameworks/web-server/http-error';

/**
 * Generate random order numbers
 * @todo This function will generate random order numbers. Modify this method to generate a sequential order number
 * @returns
 */
async function generateOrderNumber() {
  const prefix = 'ARM';
  const timestamp = Date.now(); // Current timestamp in milliseconds
  const random = Math.floor(Math.random() * 1000); // Random number between 0 and 999
  return `${prefix}${timestamp}${random}`;
}

/**
 * createOrderUseCase
 * @param {any} orderData - The data for the order to be created
 * @param {any} orderRepositoryInt - The interface for the order repository
 * @param {Types.ObjectId} userId - The ID of the user creating the order
 * @param {any} orderViewRepository - The repository for fetching products
 * @param {any} userRepository - The repository for fetching user details
 * @param {any} RazorpayService - The Razorpay service for creating orders
 * @returns {Promise<OrderEntity>}
 */
const createOrderUseCase = async (
  orderData: any,
  orderRepositoryInt: any,
  userId: Types.ObjectId,
  orderViewRepository: any,
  userRepository: any,
  promocodeRepository: any,
  promocodeClaimRepository: any,
  RazorpayService: any,
): Promise<OrderEntity> => {

  if(!orderData.deviceType) {
    orderData.deviceType = 'APP'
    //throw new ERROR.InvalidInputError('Device type is required. Please upgrade to the latest version of the app and try again.');
  }

   // If promocodeId exists, create and save a PromocodeClaimEntity
   if (orderData.promocode) {
    const promocode = await promocodeRepository.findPromocode(orderData.promocode);

    if(promocode && promocode._id){
      const alreadyClaimed = await promocodeClaimRepository.checkPromocodeAlredyClaim(orderData.promocode, userId);
      if (alreadyClaimed) {

        throw new ERROR.DocumentExistsError('Promocode already claimed!');
      }
    }else{
      throw new ERROR.NotFoundError('Promocode not found!.');
    }

  }

  // Fetch user details
  const userDetails = await userRepository.getOneUser(userId);

  // Extract product IDs from the order data
  const productIds = orderData.products.map((item: any) => item.productsId);

  // Fetch product details based on the product IDs
  const products = await orderViewRepository.findProducts(productIds);

  const address = await orderViewRepository.findAddress(orderData.addressId);

  const deliveryAddress = {
    fullName: address ? address.fullName : 'Name not found',
    address: address ? address.address : 'Address not found',
    city: address ? address.city : 'City not found',
    state: address ? address.state : 'State not found',
    zipcode: address ? address.zipcode : 'Zipcode not found',
    countryCode: address ? address.countryCode : 'Zipcode not found',
    phone: address ? address.phone : 'Zipcode not found',
  };

  // Prepare notes for Razorpay
  const notes = {
    userId: userId,
    name: userDetails?.name,
    phone: `+${userDetails.countryCode}${userDetails.mobileNumber}`,
    email: userDetails?.email,
  };

  // Map through the products and prepare product details for the order
  const productDetails = products.map((product: any) => {
    const purchasedProduct = orderData.products.find((p: any) => p.productsId === product._id.toString());
    return {
      productName: product.productName,
      mrp: product.mrp,
      sellingPrice: product.sellingPrice,
      discountPercentage: product.discountPercentage,
      purchasedQuantity: purchasedProduct.quantity,
      images: product.images
    };
  });

  // Calculate the grand total based on selling price and quantity
  const subTotal = productDetails.reduce((total: any, product: any) => {
    return total + product.sellingPrice * product.purchasedQuantity;
  }, 0);

  // Create receipt
  const receipt = await generateOrderNumber();

  // Create Razorpay order
  const razorpayService = new RazorpayService();
  const razorpayOrder: any = await razorpayService.createOrder(orderData.grandTotal, orderData.currency, receipt, notes);

  // Create the order entity with the status set to "pending"
  const orderEntity: OrderEntity = new OrderEntity(
    new Types.ObjectId(), // _id
    true,
    receipt, // orderId
    'pending',
    new Date(), // dateOrdered
    productDetails, // productDetails array
    subTotal, // subTotal (since subTotal is now calculated as grandTotal)
    orderData.grandTotal, // grandTotal
    orderData.discountPercentage || 0, // discountPercentage
    orderData.discountAmount || 0, // discountAmount
    orderData.taxAmount || 0,
    orderData.taxPercentage || 0,
    userId, // userId
    OrderStatus.PENDING,
    PaymentStatus.PENDING, // paymentStatus
    orderData.paymentMode, // paymentMode
    deliveryAddress,
    null, // dateOrderAccepted
    null, // dateOrderPacked
    null, // dateOrderDispatched
    null, // dateOrderDelivered
    null, // dateOrderReturned
    null, // dateOrderCancelled
    orderData.promocode,
    orderData.currency, // currency
    orderData.promoDiscounts || 0, // promoDiscounts
    userId, // createdUser
    new Date(), // createdAt
    userId, // updatedUser
    new Date(), // updatedAt
    orderData.deviceType || ''
  );

  // Save the order entity in the repository
  await orderRepositoryInt.createOrder(orderEntity);
  return razorpayOrder;
};

export default createOrderUseCase;
