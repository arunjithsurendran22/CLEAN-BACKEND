import PromocodeEntity from '../../../entities/promocode-entity';

/**
 * Get all promocodes with pagination and search functionality
 * @param {string} pageNumber - Number of promocodes to skip
 * @param {string} pageSize - Maximum number of promocodes to return
 * @param {string} searchTag - Search term
 * @param {string} adminId - Admin ID
 * @param {any} promocodeRepositoryInt - The promocode repository interface
 * @returns {Promise<{ promocodes: PromocodeEntity[]; hasNext: boolean }>}
 */
const getPromocodesUseCase = async (
  pageNumber: string,
  pageSize: string,
  searchTag: string,
  adminId: string,
  promocodeRepositoryInt: any,
): Promise<{ promocodes: PromocodeEntity[]; hasNext: boolean }> => {
  return await promocodeRepositoryInt.getPromocodes(pageNumber, pageSize, searchTag, adminId);
};

export default getPromocodesUseCase;
