/**
 * getCartTotalUseCase
 * @param {string} userId - The ID of the user
 * @param {any} cartRepositoryInt - The repository interface
 * @returns {Promise<number>}
 */
 const getCartTotalUseCase = async (userId: string, cartRepositoryInt: any): Promise<number> => {
    return await cartRepositoryInt.getCartTotal(userId);
  };
  

  export default getCartTotalUseCase