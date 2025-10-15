import ERROR from '../../../frameworks/web-server/http-error';
import config from '../../../config/config';
import { Types } from 'mongoose';
import PromocodeClaimEntity from '../../../entities/promocode-claim-entity';
import clearCartUseCase from '../cart/clear';
import NotificationEntity from '../../../entities/notification-entity';

/**
 * Verify payment for an order and update order status.
 * @param {string} userId - The ID of the user.
 * @param {string} order_id - The ID of the order.
 * @param {string} payment_id - The payment ID from Razorpay.
 * @param {string} razorpay_signature - The Razorpay signature.
 * @param {any} orderViewRepository - The repository for orders.
 * @param {any} RazorpayService - The service to interact with Razorpay.
 * @returns {Promise<any>} - The updated order details.
 */
const verifyOrderUseCase = async (
  userId: string,
  orderViewRepository: any,
  promocodeRepository :any,
  promocodeClaimRepository: any,
  cartRepository :any,
  notificationRepository: any,
  order_id: string,
  receipt :string,
  payment_id: string,
  razorpay_signature: string,
  RazorpayService: any,
): Promise<any> => {
  // Fetch order details by order ID
  const orderId = receipt;
  const orderDetails = await orderViewRepository.findByOrderId(orderId);

  if (orderDetails && orderDetails._id) {
    // Verify Razorpay payment

    const razorpayService = new RazorpayService();
    const verificationResult = await razorpayService.verifyAndCapturePayment(
      order_id,
      payment_id,
      orderDetails.grandTotal, // Adjusted to use the appropriate amount field
      config.currency,
      razorpay_signature,
    );

    if (verificationResult) {
      //Update order status after successful payment verification
      const updatedOrder = await updateOrder(orderDetails._id.toString(), payment_id, orderViewRepository);
      console.log('updatedOrder', updatedOrder);

      await clearCartUseCase(userId, cartRepository);

      if (orderDetails.promocode) {
        const promocode = await promocodeRepository.findPromocode(orderDetails.promocode);
    
        const promocodeClaimEntity = new PromocodeClaimEntity(
          new Types.ObjectId(), // _id
          true,
          promocode._id,
          promocode.promocode,
          new Types.ObjectId(userId),
          new Date(),
          orderDetails.orderId,
          new Types.ObjectId(userId),
          new Date(),
          new Types.ObjectId(userId),
          new Date(),
        );
    
        await promocodeClaimRepository.createPromocodeClaim(promocodeClaimEntity);
        // Update the claimed count for the promocode
        await promocodeClaimRepository.updatePromocodeClaimCount(promocode._id);

      }
      sendNotification(userId, orderDetails.orderId, notificationRepository)


      return updatedOrder;
    } else {
      throw new ERROR.HttpError('Failed to verify payment!');
    }
  } else {
    throw new ERROR.NotFoundError('Order details not found!');
  }
};

/**
 * Update order details after payment verification.
 * @param {string} orderId - The objectId of the order.
 * @param {string} payment_id - The Razorpay payment ID.
 * @param {any} orderRepository - The repository for orders.
 * @returns {Promise<any>} - The updated order details.
 */
const updateOrder = async (orderId: string, payment_id: string, orderViewRepository: any): Promise<any> => {
  const updateData = {
    orderStatus:'accepted',
    dateOrderAccepted :new Date(),
    paymentStatus: 'paid', 
    paymentId: payment_id,
  };
  return await orderViewRepository.updateOrderById(orderId, updateData);
};

const sendNotification = async (userId :string, orderId :string, notificationRepository:any) => {
   let notificationEntity: NotificationEntity = new NotificationEntity(
    null,
    userId,
    'Order Placed',
    `Thank you for your purchase! Your order with Order ID ${orderId} has been placed successfully. The items will be delivered soon.`,
    orderId,
    'order',
    false,
    true,
    userId,
    null,
    new Date(),
    null
   )
   await notificationRepository.addNotification(notificationEntity)
}

export default verifyOrderUseCase;
