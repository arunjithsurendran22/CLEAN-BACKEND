/**
 * delete
 * @param {string} id
 * @returns
 */
const deleteProductUseCase = async (id: string, productRepositoryInt: any): Promise<any> => {
  return productRepositoryInt.deleteProduct(id);
};

export default deleteProductUseCase;
