/**
 * deleteCartItemUseCase
 * @param {string} cartItemId - The ID of the cart item to be deleted
 * @param {any} cartRepositoryInt - The repository interface
 * @returns {Promise<void>}
 */
const deleteAllCartItemUseCase = async (cartItemId: string, cartRepositoryInt: any): Promise<void> => {
    return await cartRepositoryInt.deleteAllCartItem(cartItemId);
  };
  
  export default deleteAllCartItemUseCase;
  