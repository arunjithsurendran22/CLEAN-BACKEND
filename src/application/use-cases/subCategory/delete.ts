const deleteSubCategory = async (id: string, subCategoryRepositoryInt: any): Promise<any> => {
  return subCategoryRepositoryInt.deleteSubCategory(id);
};

export default deleteSubCategory;