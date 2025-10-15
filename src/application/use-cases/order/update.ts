import OrderEntity from '../../../entities/order/order-entity';

/**
 * updateOrderUseCase
 * @param {string} orderId - The ID of the order to be updated
 * @param {any} orderUpdates - The updates to be applied
 * @param {any} orderRepositoryInt - The interface for the order repository
 * @returns {Promise<OrderEntity | null>}
 */
const updateOrderUseCase = async (
  orderId: string,
  orderUpdates: any,
  orderRepositoryInt: any
): Promise<OrderEntity | null> => {
  return await orderRepositoryInt.updateOrder(orderId, orderUpdates);
};

export default updateOrderUseCase;
