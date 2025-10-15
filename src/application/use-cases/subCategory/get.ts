const get = async (pageNumber: string, pageSize: string, searchTag:string, fromDate:string, toDate:string, archived:string, category: string, subCategoryRepositoryInt: any): Promise<any> => {
  return subCategoryRepositoryInt.getAllSubCategory(pageNumber, pageSize, searchTag, fromDate, toDate, archived, category);
};

export default get;