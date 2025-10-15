import CategoryEntity from '../../../entities/category/category-entity';

const categoryRepositoryInt = (repository: any) => {
  const createCategory = (categoryEntity: CategoryEntity) => {
    return repository.createCategory(categoryEntity);
  };

  /**
   * Get all products with pagination and filters
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {object} searchTag - Filters to apply
   * @returns {Promise<{ products: ProductEntity[]; count: number }>}
   */
  const getCategory = (
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    contentType: string,
  ): Promise<{ category: CategoryEntity[]; hasNext: boolean }> => {
    return repository.getCategory(pageNumber, pageSize, searchTag, contentType);
  };

  const getAllCategories = (
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    fromDate: string,
    toDate: string,
    archived: string

  ): Promise<{ category: CategoryEntity[]; count: number,  hasNext: boolean }> => {
    return repository.getAll(pageNumber, pageSize, searchTag, fromDate, toDate, archived);
  };

  const updateCategory = (id: string, obj: any) => {
    return repository.updateCategory(id, obj);
  };

  const deleteCategory = (id: string) => {
    return repository.deleteCategory(id);
  };
  const getCategoryById = (id: string) => {
    return repository.getCategoryById(id);
  };

  const findCategoryNames = (categories: string[]) => {
    return repository.getCategoryNames(categories);
  };

  return {
    createCategory,
    getCategory,
    updateCategory,
    deleteCategory,
    getCategoryById,
    getAllCategories,
    findCategoryNames
  };
};

export default categoryRepositoryInt;
