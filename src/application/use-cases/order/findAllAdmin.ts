/**
 * Get all
 * @param {string} adminId
 * @param {string} pageNumber
 * @param {string} pageSize
 * @param {string} searchTag
 * @returns {Promise<{ products: ProductEntity[]; }>}
 */
const getAllOrdersAdminUseCase = async (
  adminId:string,
  pageNumber: string,
  pageSize: string,
  searchTag: string,
  orderStatus: string,
  fromDate: string,
  toDate:string,
  orderRepositoryInt: any,
): Promise<any> => {
  return await orderRepositoryInt.getAllOrdersAdmin(adminId,pageNumber, pageSize, searchTag, orderStatus, fromDate, toDate);
};

export default getAllOrdersAdminUseCase;
