import PromocodeEntity from '../../../entities/promocode-entity';

/**
 * Get all promocodes with pagination and search functionality
 * @param {string} pageNumber - Number of promocodes to skip
 * @param {string} pageSize - Maximum number of promocodes to return
 * @param {string} searchTag - Search term
 * @param {string} adminId - Admin ID
 * @param {string} fromDate
 * @param {string} toDate
 * @param {string} archived,
 * @param {any} promocodeRepositoryInt - The promocode repository interface
 * @returns {Promise<{ promocodes: PromocodeEntity[]; hasNext: boolean }>}
 */
const getAllPromocodes = async (
  pageNumber: string,
  pageSize: string,
  searchTag: string,
  adminId: string,
  fromDate: string,
  toDate: string,
  archived: string,
  promocodeRepositoryInt: any,
): Promise<{ promocodes: PromocodeEntity[]; count: number, hasNext: boolean }> => {
  return await promocodeRepositoryInt.getAllPromocodes(pageNumber, pageSize, searchTag, adminId, fromDate, toDate, archived);
};

export default getAllPromocodes;