
/**
 * find primart address
 * @param {string} userId - The ID of the user
 * @param {any} addressRepositoryInt - The repository interface
 * @returns {Promise<void>}
 */
const getPrimaryAddressUseCase = async (userId: string, repository: any)=> {
  return await repository.getPrimary(userId);
};

export default getPrimaryAddressUseCase;
