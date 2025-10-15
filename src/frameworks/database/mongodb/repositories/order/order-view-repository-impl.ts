// order-view-repository-impl.ts
import OrderEntity from '../../../../../entities/order/order-entity';
import AddressEntity from '../../../../../entities/address-entity';
import ProductEntity from '../../../../../entities/product/product-entity';
import ADDRESS from '../../models/address/address';
import PRODUCT from '../../models/product/product';
import ORDER from '../../models/order/order';
import CANCELLATION_REASON from '../../models/cancellationResons/cancellation-reason';
import { ICancellationReason } from '../../models/cancellationResons/cancellation-reason-model';


/**
 * orderViewRepositoryImpl
 * @returns {object} Repository implementation
 */
const orderViewRepositoryImpl = () => {
  const findProducts = async (productIds: string[]): Promise<ProductEntity[]> => {
    const products = await PRODUCT.find({ _id: { $in: productIds } }).exec();
    return products as ProductEntity[];
  };

  const findAddress = async (addressId: string): Promise<AddressEntity | null> => {
    const address = await ADDRESS.findById(addressId).exec();
    return address as AddressEntity | null;
  };

  /**
   * Get order by findByOrderId
   * @param {string} orderId - The ID of the order
   * @returns {Promise<OrderEntity | null>}
   */
  const findByOrderId = async (orderId: string): Promise<OrderEntity | null> => {
    const order = await ORDER.findOne({ orderId }).exec();
    return order as OrderEntity | null;
  };

  /**
   * Update order details by ID
   * @param {string} orderId - The ID of the order
   * @param {Partial<OrderEntity>} updateData - The data to update
   * @returns {Promise<OrderEntity | null>}
   */
  const updateOrderById = async (orderId: string, updateData: Partial<OrderEntity>): Promise<OrderEntity | null> => {
    const updatedOrder = await ORDER.findByIdAndUpdate(orderId, updateData, { new: true }).exec();
    return updatedOrder as OrderEntity | null;
  };

  /**
   * Get reason by ID
   * @param {string} reasonId - The ID of the reason
   * @returns {Promise<ICancellationReason | null>}
   */
  const findReasonById = async (reasonId: string): Promise<ICancellationReason | null> => {
    const reason = await CANCELLATION_REASON.findById(reasonId).exec();
    return reason as ICancellationReason | null;
  };

  

  return {
    findProducts,
    findAddress,
    findByOrderId,
    updateOrderById,
    findReasonById,
  
  };
};

export default orderViewRepositoryImpl;
