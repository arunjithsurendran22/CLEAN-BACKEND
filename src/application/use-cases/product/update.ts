/**
 * update
 * @param {string} id
 * @param {ProductRequest} updateData
 * @returns {Promise<ProductEntity>}
 */
const updateProductUseCase = async (id: string, updateData: any, productRepositoryInt: any): Promise<any> => {
  return productRepositoryInt.updateProduct(id, updateData);
};

export default updateProductUseCase;
