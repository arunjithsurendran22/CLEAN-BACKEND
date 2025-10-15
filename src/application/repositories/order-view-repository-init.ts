import ProductEntity from '../../entities/product/product-entity';
import AddressEntity from '../../entities/address-entity';
import OrderEntity from './../../entities/order/order-entity';
import { ICancellationReason } from '../../frameworks/database/mongodb/models/cancellationResons/cancellation-reason-model';
import PromocodeEntity from '../../entities/promocode-entity';

const orderViewRepositoryInt = (repository: any) => {
  /**
   * findProducts
   * @param {string[]} productIds - Array of product IDs
   * @returns {Promise<ProductEntity[]>}
   */
  const findProducts = (productIds: string[]): Promise<ProductEntity[]> => {
    return repository.findProducts(productIds); // Call findProducts, not findingProducts
  };

  /**
   * findAddress
   * @param {string} addressId - Address ID
   * @returns {Promise<AddressEntity[]>}
   */
  const findAddress = (addressId: string): Promise<AddressEntity[]> => {
    return repository.findAddress(addressId);
  };

  /**
   * Get a single order by ID
   * @param {string} orderId - The ID of the order
   * @returns {Promise<OrderEntity | null>}
   */

  const findByOrderId = (orderId: string): Promise<OrderEntity | null> => {
    return repository.findByOrderId(orderId); // Ensure this matches the method name in `orderViewRepositoryImpl`
  };

  /**
   * updateOrderById
   * @param {string} orderId - The ID of the order
   * @param {object} updateData
   * @returns {Promise<OrderEntity | null>}
   */

  const updateOrderById = (orderId: string, updateData: Partial<OrderEntity>): Promise<OrderEntity | null> => {
    return repository.updateOrderById(orderId, updateData); // Ensure this matches the method name in `orderViewRepositoryImpl`
  };

  /**
   * get reason
   * @param {string} reasonId - The ID of the order
   * @returns {Promise<OrderEntity | null>}
   */

  const findReasonById = (reasonId: string): Promise<ICancellationReason | null> => {
    return repository.findReasonById(reasonId); // Ensure this matches the method name in `orderViewRepositoryImpl`
  };

  /**
   * get promocode
   * @param {string} promocodeId - The ID of the order
   * @returns {Promise<PromocodeEntity | null>}
   */

  const findPromocodeById = (promocodeId: string): Promise<PromocodeEntity | null> => {
    console.log("promocodeId int",promocodeId);
    
    return repository.findReasonById(promocodeId); // Ensure this matches the method name in `orderViewRepositoryImpl`
  };

  return {
    findProducts,
    findAddress,
    findByOrderId,
    updateOrderById,
    findReasonById,
    findPromocodeById,
  };
};

export default orderViewRepositoryInt;
