/**
 * Get all
 * @param {string} userId
 * @param {string} pageNumber
 * @param {string} pageSize
 * @param {string} searchTag
 * @returns {Promise<{ products: ProductEntity[]; }>}
 */
const getAllOrdersUserUseCase = async (
  userId: string,
  pageNumber: string,
  pageSize: string,
  searchTag: string,
  orderStatus: string,
  orderRepositoryInt: any,
): Promise<any> => {
  return await orderRepositoryInt.getAllOrdersUser(userId, pageNumber, pageSize, searchTag, orderStatus);
};

export default getAllOrdersUserUseCase;
