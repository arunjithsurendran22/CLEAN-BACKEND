import CartEntity from '../../../entities/cart-entity';

/**
 * getSingleCartItemUseCase
 * @param {string} cartItemId - The ID of the cart item
 * @param {any} cartRepositoryInt - The repository interface
 * @returns {Promise<CartEntity | null>}
 */
const getSingleCartItemUseCase = async (cartItemId: string, cartRepositoryInt: any): Promise<CartEntity | null> => {
  return await cartRepositoryInt.getSingleCartItemById(cartItemId);
};

export default getSingleCartItemUseCase;
