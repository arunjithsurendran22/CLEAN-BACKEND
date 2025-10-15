import { Types } from "mongoose";
import OrderEntity from "../../../entities/order/order-entity";

/**
 * getOrdersByUserIdUseCase
 * @param {string} pageNumber - The page number for pagination
 * @param {string} pageSize - The page size for pagination
 * @param {string} contentType - The content type for filtering
 * @param {Types.ObjectId} userId - The ID of the user
 * @param {any} orderRepositoryInt - The interface for the order repository
 * @returns {Promise<{ orders: OrderEntity[], hasNext: boolean }>}
 */
const getOrdersByUserIdUseCase = async (
    pageNumber: string,
    pageSize: string,
    contentType: string,
    userId: Types.ObjectId,
    orderRepositoryInt: any
  ): Promise<{ orders: OrderEntity[], hasNext: boolean }> => {
    return await orderRepositoryInt.findOrdersByUserId(pageNumber, pageSize, contentType, userId);
  };
  
  export default getOrdersByUserIdUseCase;
  