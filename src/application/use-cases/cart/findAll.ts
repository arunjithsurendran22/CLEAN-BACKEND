import CartEntity from '../../../entities/cart-entity';

/**
 * getCartItemsByUserIdUseCase
 * @param {string} pageNumber
 * @param {string} pageSize
 * @param {string} contentType
 * @param {string} userId - The ID of the user
 * @param {any} cartRepositoryInt - The repository interface
 * @returns {Promise<{ cartItems: CartEntity[], hasNext: boolean }>}
 */
const getCartItemsByUserIdUseCase = async (
  pageNumber: string,
  pageSize: string,
  contentType: string,
  userId: string,
  cartRepositoryInt: any,
): Promise<{ cartItems: CartEntity[], hasNext: boolean }> => {
  return await cartRepositoryInt.getCartItemsByUserId(pageNumber, pageSize, contentType, userId);
};

export default getCartItemsByUserIdUseCase;
