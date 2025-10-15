import PromocodeEntity from '../../../entities/promocode-entity';

/**
 * Update a promocode by ID
 * @param {string} id - The ID of the promocode to be updated
 * @param {Partial<PromocodeEntity>} promocodeData - The updated promocode data
 * @param {any} promocodeRepositoryInt - The promocode repository interface
 * @returns {Promise<PromocodeEntity>}
 */
const updatePromocodeUseCase = async (id: string, promocodeData: Partial<PromocodeEntity>, promocodeRepositoryInt: any): Promise<PromocodeEntity | null> => {
  return await promocodeRepositoryInt.updatePromocode(id, promocodeData);
};

export default updatePromocodeUseCase;
