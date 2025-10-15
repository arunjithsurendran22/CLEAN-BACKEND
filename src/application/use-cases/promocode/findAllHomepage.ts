import PromocodeEntity from '../../../entities/promocode-entity';

/**
 * Get all promocodes with search functionality
 * @param {any} promocodeRepositoryInt - The promocode repository interface
 * @returns {Promise<{ promocodes: PromocodeEntity[] }>}
 */
const getPromocodesHomePageUseCase = async (
  promocodeRepositoryInt: any
): Promise<{ promocodes: PromocodeEntity[] }> => {
  return await promocodeRepositoryInt.getPromocodesHomePage();
};

export default getPromocodesHomePageUseCase;
