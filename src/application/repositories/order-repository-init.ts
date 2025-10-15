import { OrderStatus } from '../../frameworks/database/mongodb/models/order/order-model';
import OrderEntity from '../../entities/order/order-entity';
import CancellationReasonEntity from '../../entities/order/cancellation-reason-entity';

const orderRepositoryInt = (repository: any) => {
  /**
   * Add a new order
   * @param {OrderEntity} orderEntity - The order entity to be added
   * @returns {Promise<OrderEntity>}
   */
  const createOrder = (orderEntity: OrderEntity): Promise<OrderEntity> => {
    return repository.createOrder(orderEntity);
  };

  /**
   * Get order by ID
   * @param {string} id - The ID of the order
   * @returns {Promise<OrderEntity>}
   */
  const getSingleOrder = (id: string): Promise<OrderEntity> => {
    return repository.getSingleOrder(id);
  };

  /**
   * Get order by _id
   * @param {string} id - The ID of the order
   * @returns {Promise<OrderEntity>}
   */
  const getSingleOrderById = (id: string): Promise<OrderEntity> => {
    return repository.getSingleOrderById(id);
  };

  const getSingleOrderForAdmin = (id: string): Promise<OrderEntity> => {
    return repository.getSingleOrderForAdmin(id);
  };

  /**
   * Get all orders with pagination and filters
   *  @param {string} adminId
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {object} searchTag - Filters to apply
   * @returns {Promise<{ orders: OrderEntity[]; count: number }>}
   */
  const getAllOrdersAdmin = (
    adminId: string,
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    orderStatus: string,
    fromDate: string,
    toDate: string
  ): Promise<{ orders: OrderEntity[]; count: number, hasNext: boolean }> => {
    return repository.getAllOrders(adminId, pageNumber, pageSize, searchTag, orderStatus, fromDate, toDate);
  };
  /**
   * Get all orders with pagination and filters
   *  @param {string} userId
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {object} searchTag - Filters to apply
   * @returns {Promise<{ orders: OrderEntity[]; count: number }>}
   */
  const getAllOrdersUser = (
    userId: string,
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    orderStatus: string,
  ): Promise<{ orders: OrderEntity[]; hasNext: boolean }> => {
    return repository.getAllOrdersUser(userId, pageNumber, pageSize, searchTag, orderStatus);
  };

  /**
   * Get the total value of all orders for a specific user
   * @param {string} userId - The ID of the user
   * @returns {Promise<number>}
   */
  const getOrderTotal = (userId: string): Promise<number> => {
    return repository.getOrderTotal(userId);
  };

  /**
   * Get the total value of all orders for a specific user
   * @param {string} userId - The ID of the user
   * @param {string} reason
   * @returns {Promise<number>}
   */
  const cancelOrder = (orderId: string, userId: string, reason: string): Promise<number> => {
    return repository.cancelOrder(orderId, userId, reason);
  };

  /**
   * Get the total value of all orders for a specific user
   * @returns {Promise<number>}
   */
  const getCancellationReason = (): Promise<number> => {
    return repository.getCancellationReason();
  };

  /**
   * updateOrderStatus
   * @param {string} orderId - The ID of the user
  
   * @returns {Promise<number>}
   */
  const updateOrderStatus = (orderId: string, status: OrderStatus): Promise<number> => {
    return repository.updateOrderStatus(orderId, status);
  };

  /**
   * addCancellationReason reson
  
   *  @param {CancellationReasonEntity} cancellationReasonEntity
   * @returns {Promise<CancellationReasonEntity>}
   */
  const addCancellationReason = (cancellationReasonEntity: CancellationReasonEntity): Promise<CancellationReasonEntity> => {
    return repository.addCancellationReason(cancellationReasonEntity);
  };

  return {
    createOrder,
    getSingleOrder,
    getAllOrdersAdmin,
    getAllOrdersUser,
    getOrderTotal,
    cancelOrder,
    getCancellationReason,
    updateOrderStatus,
    addCancellationReason,
    getSingleOrderForAdmin,
    getSingleOrderById
  };
};

export default orderRepositoryInt;
