/**
 * deleteOrderUseCase
 * @param {string} orderId - The ID of the order to be deleted
 * @param {any} orderRepositoryInt - The interface for the order repository
 * @returns {Promise<void>}
 */
const deleteOrderUseCase = async (orderId: string, orderRepositoryInt: any): Promise<void> => {
    await await orderRepositoryInt.removeOrder(orderId);
  };
  
  export default deleteOrderUseCase;
  