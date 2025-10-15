const get = async (skip: string, limit: string, categoryRepositoryInt: any): Promise<any> => {
  return await categoryRepositoryInt.getCategory(skip, limit);
};

export default get;
