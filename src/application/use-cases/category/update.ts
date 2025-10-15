const update = async (id: string, updateData: any, categoryRepositoryInt: any): Promise<any> => {
  return await categoryRepositoryInt.updateCategory(id, updateData);
};

export default update;
