import PromocodeEntity from '../../../entities/promocode-entity';

/**
 * Delete a promocode by ID
 * @param {string} id - The ID of the promocode to delete
 * @param {any} promocodeRepositoryInt - The promocode repository interface
 * @returns {Promise<PromocodeEntity | null>}
 */
const deletePromocodeUseCase = async (id: string, promocodeRepositoryInt: any): Promise<PromocodeEntity | null> => {
  return await promocodeRepositoryInt.deletePromocode(id);
};

export default deletePromocodeUseCase;
