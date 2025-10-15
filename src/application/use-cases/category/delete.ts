const deleteCategory = async (id: string, categoryRepositoryInt: any): Promise<any> => {
    return await categoryRepositoryInt.deleteCategory(id);
  };
  
  export default deleteCategory;
  