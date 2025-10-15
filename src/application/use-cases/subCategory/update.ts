const update = async (id: string, updateData: any, subCategoryRepositoryInt: any): Promise<any> => {
  return subCategoryRepositoryInt.updateSubCategory(id, updateData);
};

export default update;