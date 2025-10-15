import PromocodeEntity from "../../../entities/promocode-entity";

/**
 * Get a single promocode by ID
 * @param {string} id - The ID of the promocode to fetch
 * @param {any} promocodeRepositoryInt - The promocode repository interface
 * @returns {Promise<PromocodeEntity | null>}
 */
const getSinglePromocodeUseCase = async (id: string, promocodeRepositoryInt: any): Promise<PromocodeEntity | null> => {
  return await promocodeRepositoryInt.getSinglePromocode(id);
};

export default getSinglePromocodeUseCase;
