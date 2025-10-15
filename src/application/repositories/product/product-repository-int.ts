import ProductEntity from '../../../entities/product/product-entity';

const productRepositoryInt = (repository: any) => {
  /**
   * Create a new product
   * @param {ProductEntity} productEntity - The product entity to be created
   * @returns {Promise<ProductEntity>}
   */
  const createProduct = (productEntity: ProductEntity): Promise<ProductEntity> => {
    return repository.createProduct(productEntity);
  };

  /**
   * Get all products with pagination and filters
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {object} searchTag - Filters to apply
   * @returns {Promise<{ products: ProductEntity[]; count: number }>}
   */
  const getProducts = (
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    contentType: string,
  ): Promise<{ products: ProductEntity[]; hasNext: boolean }> => {
    return repository.getProducts(pageNumber, pageSize, searchTag, contentType);
  };

  /**
   * Get a product by ID
   * @param {string} id - The ID of the product
   * @returns {Promise<ProductEntity>}
   */
  const getProductById = (id: string): Promise<ProductEntity> => {
    return repository.getProductById(id);
  };

  /**
   * Update a product by ID
   * @param {string} id - The ID of the product to be updated
   * @param {object} obj - The updated product data
   * @returns {Promise<ProductEntity>}
   */
  const updateProduct = (id: string, obj: any): Promise<ProductEntity> => {
    return repository.updateProduct(id, obj);
  };

  /**
   * Delete a product by ID
   * @param {string} id - The ID of the product to be deleted
   * @returns {Promise<void>}
   */
  const deleteProduct = (id: string): Promise<void> => {
    return repository.deleteProduct(id);
  };

  /**
   * Get products for a specific user with pagination and filters
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {string} searchTag - Filters to apply
   * @param {string} category - Filters to apply
   * @param {string} rating - Filters to apply
   * @returns {Promise<{ products: ProductEntity[]; count: number }>}
   */
  const getUserProducts = (
    userId: string,
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    contentType: string,
    category: string,
    rating: string,
    lowestPrice: string,
    highestPrice: string,
    newest :string,
    subcategory: string
  ): Promise<{ products: ProductEntity[]; hasNext: boolean }> => {
   
    return repository.getUserProducts(userId, pageNumber, pageSize, searchTag, contentType, category, rating, lowestPrice, highestPrice, newest, subcategory);
  };

  const getAllProducts = (
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    fromDate: string,
    toDate: string,
    archived: string
  ): Promise<{ products: ProductEntity[]; count: number; hasNext: boolean }> => {
   

    return repository.getAllProducts(pageNumber, pageSize, searchTag, fromDate, toDate, archived);
  };

  /**
   * Get products getProductsPopularDeals
   * @param {string} skip - Number of products to skip
   * @param {string} limit - Maximum number of products to return
   * @param {object} filters - Filters to apply
   * @returns {Promise<{ products: ProductEntity[]; count: number }>}
   */
  const getProductsPopularDeals = (skip: string, limit: string, filters: any): Promise<{ products: ProductEntity[]; count: number }> => {
    return repository.getProductsPopularDeals(skip, limit, filters);
  };

  /**
   * Search products with pagination and filters
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {string} searchTag - Filters to apply
   * @param {string} contentType - Content type to filter by
   * @returns {Promise<{ products: ProductEntity[]; hasNext: boolean }>}
   */
  const searchProducts = (searchTag: string, contentType: string): Promise<{ products: ProductEntity[]; hasNext: boolean }> => {
    return repository.searchProducts(searchTag, contentType);
  };

  return {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getUserProducts,
    getProductsPopularDeals,
    searchProducts,
    getAllProducts
  };
};

export default productRepositoryInt;
