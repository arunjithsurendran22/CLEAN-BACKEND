import SubCategoryEntity from '../../../entities/SubCategory/subCategory-entity';

const subCategoryRepositoryInt = (repository: any) => {
  const createSubCategory = (subCategoryEntity: SubCategoryEntity) => {
    return repository.createSubCategory(subCategoryEntity);
  };

  const getSubCategory = (skip: string, limit: string): Promise<{ subCategory: SubCategoryEntity[]; count: number }> => {
    return repository.getSubCategory(skip, limit);
  };

  const getAllSubCategory = (pageNumber: string, pageSize: string, searchTag: string, fromDate: string, toDate: string, archived: string, category: string): Promise<{ subCategory: SubCategoryEntity[]; count: number, hasNext: boolean }> => {
    return repository.getAllSubCategory(pageNumber, pageSize, searchTag, fromDate, toDate, archived, category);
  };

  const updateSubCategory = (id: string, obj: any) => {
    return repository.updateSubCategory(id, obj);
  };

  const deleteSubCategory = (id: string) => {
    return repository.deleteSubCategory(id);
  };

  // Methods for user-specific operations
  const getUserSubCategories = (skip: string, limit: string, categoryId: string) => {
    return repository.getUserSubCategories(skip, limit, categoryId);
  };

  const findSubCategoryNames = (subcategories: string[]) => {
    return repository.getSubCategoryNames(subcategories);
  };

  return {
    createSubCategory,
    getSubCategory,
    updateSubCategory,
    deleteSubCategory,
    getUserSubCategories,
    getAllSubCategory,
    findSubCategoryNames
  };
};

export default subCategoryRepositoryInt;
