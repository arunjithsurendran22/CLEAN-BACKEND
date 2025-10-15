/**
 * deleteCartItemUseCase
 * @param {string} id - The Product ID of the cart item to be deleted
 * @param {string} userId - The user id 
 * @param {any} cartRepositoryInt - The repository interface
 * @returns {Promise<void>}
 */
const removeCartItemUseCase = async (id: string, userId: string, repository: any): Promise<void> => {
  // Implementation of the function
  await repository.removeCartItem(id, userId); // Ensure this only performs the action and doesn't return an item
};


export default removeCartItemUseCase;
