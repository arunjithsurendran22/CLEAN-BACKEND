import ProductEntity from "../../../entities/product/product-entity";

/**
 * Get all products with pagination and filters
 * @param {string} pageNumber
 * @param {string} pageSize
 * @param {string} searchTag
 * @param {string} category
 * @param {string} rating
 * @param {string} lowestPrice
 * @param {string} highestPrice
 * @param {string} contentType
 * @param {any} productRepositoryInt - The product repository interface
 * @returns {Promise<{ products: ProductEntity[]; hasNext: boolean }>}
 */
const getProductsUseCase = async (
  userId :string,
  pageNumber: string,
  pageSize: string,
  searchTag: string,
  contentType: string,
  category: string,
  rating: string,
  lowestPrice: string,
  highestPrice: string,
  newest :string,
  subcategory: string,
  productRepositoryInt: any,
): Promise<{ products: ProductEntity[]; hasNext: boolean }> => {
  

  return productRepositoryInt.getUserProducts(
    userId,
    pageNumber,
    pageSize,
    searchTag,
    contentType,
    category,
    rating,
    lowestPrice,
    highestPrice,
    newest,
    subcategory
  );
};

export default getProductsUseCase;
