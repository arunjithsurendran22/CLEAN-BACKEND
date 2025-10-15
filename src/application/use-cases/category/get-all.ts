const getCategories = async (pageNumber: string, pageSize: string, searchTag: string, fromDate: string, toDate: string, archived: string, categoryRepositoryInt: any): Promise<any> => {
    return await categoryRepositoryInt.getAllCategories(pageNumber, pageSize, searchTag, fromDate, toDate, archived);
};

export default getCategories;