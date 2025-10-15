/**
 * Cancel an order use case
 * @param {string} orderId - The ID of the order to be canceled
 * @param {string} userId - The ID of the user requesting the cancellation
 * @param {string} reasonId - The ID of the cancellation reason
 * @param {any} orderViewRepository - The repository interface for viewing orders
 * @param {any} orderRepositoryInt - The order repository interface
 * @returns {Promise<any>}
 */
const cancelOrderUseCase = async (
  orderId: string,
  userId: string,
  reasonId: string,
  orderViewRepository: any,
  orderRepositoryInt: any,
): Promise<any> => {
  // Fetch the cancellation reason using the reasonId
  const reason: any | null = await orderViewRepository.findReasonById(reasonId);

  if (!reason) {
    throw new Error('Cancellation reason not found');
  }

  // Cancel the order and update its status and cancellation reason
  return await orderRepositoryInt.cancelOrder(orderId, userId, reason.reason);
};

export default cancelOrderUseCase;
