import PromocodeEntity from "../../../entities/promocode-entity";

/**
 * Search promocodes with pagination and search functionality
 * @param {string} pageNumber - Number of promocodes to skip
 * @param {string} pageSize - Maximum number of promocodes to return
 * @param {string} searchTag - Search term
 * @param {any} promocodeRepositoryInt - The promocode repository interface
 * @returns {Promise<{ promocodes: PromocodeEntity[]; hasNext: boolean }>}
 */
const searchPromocodesUseCase = async (pageNumber: string, pageSize: string, searchTag: string, promocodeRepositoryInt: any): Promise<{ promocodes: PromocodeEntity[]; hasNext: boolean }> => {
    return await promocodeRepositoryInt.searchPromocodes(pageNumber, pageSize, searchTag);
  };
  
  export default searchPromocodesUseCase;
  