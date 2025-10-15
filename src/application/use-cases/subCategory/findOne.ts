const findOne = async (id: string, subCategoryRepositoryInit: any): Promise<any> => {
    return await subCategoryRepositoryInit.viewOneSubCategory(id);
}
export default findOne