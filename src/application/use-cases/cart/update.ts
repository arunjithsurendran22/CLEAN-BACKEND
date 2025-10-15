import CartEntity from '../../../entities/cart-entity';

/**
 * updateCartItemUseCase
 * @param {string} cartItemId - The ID of the cart item to be updated
 * @param {any} cartUpdates - The updates to be applied
 * @param {any} cartRepositoryInt - The interface for the cart repository
 * @returns {Promise<CartEntity | null>}
 */
const updateCartItemUseCase = async (
  cartItemId: string,
  cartUpdates: any,
  cartRepositoryInt: any
): Promise<CartEntity | null> => {
  return await cartRepositoryInt.updateCartItem(cartItemId, cartUpdates);
};

export default updateCartItemUseCase;
