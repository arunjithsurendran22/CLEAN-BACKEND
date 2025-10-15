import PromocodeEntity from "../../../entities/promocode-entity";

/**
 * Get all promocodes by user ID
 * @param {string} userId - The ID of the user to fetch promocodes for
 * @param {any} promocodeRepositoryInt - The promocode repository interface
 * @returns {Promise<PromocodeEntity[]>}
 */
const getPromocodesByUserIdUseCase = async (userId: string, promocodeRepositoryInt: any): Promise<PromocodeEntity[]> => {
    return await promocodeRepositoryInt.getPromocodesByUserId(userId);
  };
  
  export default getPromocodesByUserIdUseCase;
  