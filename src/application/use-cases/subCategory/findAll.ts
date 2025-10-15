const findAll = async (skip: string, limit: string, businessTypeId: string, categoryId :string, subcategoryName: string, subCategoryRepositoryInit: any): Promise<any> => {
    return await subCategoryRepositoryInit.viewAllSubCategories(skip, limit, businessTypeId, categoryId, subcategoryName)
}

export default findAll