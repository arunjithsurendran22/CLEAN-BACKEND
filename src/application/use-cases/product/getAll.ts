import ProductEntity from "../../../entities/product/product-entity";

/**
 * Get all products with pagination and filters
 * @param {string} pageNumber
 * @param {string} pageSize
 * @param {string} searchTag
 * @param {string} fromDate
 * @param {string} toDate
 * @param {string} archived
 * @param {any} productRepositoryInt - The product repository interface
 * @returns {Promise<{ products: ProductEntity[]; hasNext: boolean }>}
 */
const getAllProducts = async (
  pageNumber: string,
  pageSize: string,
  searchTag: string,
  fromDate: string,
  toDate: string,
  archived: string,
  productRepositoryInt: any,
): Promise<{ products: ProductEntity[]; count: number; hasNext: boolean }> => {
  
  return productRepositoryInt.getAllProducts(
    pageNumber,
    pageSize,
    searchTag,
    fromDate,
    toDate,
    archived
  );
};

export default getAllProducts;
