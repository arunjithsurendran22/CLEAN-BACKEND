/**
 * Get getProductsPopularDealsUseCase
 * @param {string} pageNumber
 * @param {string} pageSize
 * @param {string} searchTag
 * @returns {Promise<{ products: ProductEntity[]; }>}
 */
const getProductsPopularDealsUseCase = async (
  pageNumber: string,
  pageSize: string,
  searchTag: string,
  contentType: string,
  productRepositoryInt: any,
): Promise<any> => {
  return productRepositoryInt.getProductsPopularDeals(pageNumber, pageSize, searchTag, contentType);
};

export default getProductsPopularDealsUseCase;
