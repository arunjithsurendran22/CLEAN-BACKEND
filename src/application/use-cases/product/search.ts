/**
 * Get all
 * @param {string} searchTag
 * @param {string} contentType
 * @param {any} productRepositoryInt
 * @returns {Promise<{ products: ProductEntity[]; }>}
 */
const searchProductsUseCase = async (searchTag: string, contentType: string, productRepositoryInt: any): Promise<any> => {
  return await productRepositoryInt.searchProducts(searchTag, contentType);
};

export default searchProductsUseCase;
