/**
 * clearCartUseCase
 * @param {string} userId - The ID of the user
 * @param {any} cartRepositoryInt - The repository interface
 * @returns {Promise<void>}
 */
const clearCartUseCase = async (userId: string, cartRepositoryInt: any): Promise<void> => {
    return await cartRepositoryInt.clearAllCartItem(userId);
};

export default clearCartUseCase;
