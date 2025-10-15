import { Types } from 'mongoose';
import CancellationReasonEntity from '../../../../../entities/order/cancellation-reason-entity';
import OrderEntity from '../../../../../entities/order/order-entity';
import CANCELLATION_REASON from '../../models/cancellationResons/cancellation-reason';
import { ICancellationReason } from '../../models/cancellationResons/cancellation-reason-model';
import ORDER from '../../models/order/order';
import { IOrder, OrderStatus } from '../../models/order/order-model';

/**
 * Repository implementation for Orders
 * @returns {object} - Object containing repository methods
 */
const orderRepositoryImpl = () => {
  /**
   * Add a new order
   * @param {OrderEntity} orderEntity - The order entity to be added
   * @returns {Promise<OrderEntity>}
   */
  const createOrder = async (orderEntity: OrderEntity): Promise<OrderEntity> => {
    const order = new ORDER(orderEntity);
    const savedOrder = await order.save();
    return savedOrder;
  };

  /**
   * Get all orders for a specific user
   * @param {string} pageNumber - The page number
   * @param {string} pageSize - The page size
   * @param {string} contentType - Content type to filter by
   * @param {string} userId - The ID of the user
   * @returns {Promise<{ orders: OrderEntity[], hasNext: boolean }>}
   */
  const getOrdersByUserId = async (
    pageNumber: string,
    pageSize: string,
    contentType: string,
    userId: string,
  ): Promise<{ orders: OrderEntity[]; hasNext: boolean }> => {
    let skip = 0;
    let limit = 10; // Default page size
    let hasNext = false;

    if (pageSize) limit = parseInt(pageSize);
    if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

    // Define find query
    const findQuery: any = {
      userId,
    };

    // Apply contentType filter
    if (contentType) {
      findQuery.contentType = contentType;
    }

    // Fetch orders
    const orders = await ORDER.find(findQuery).sort({ createdAt: -1 }).skip(skip).limit(limit).exec();

    if (orders.length === limit) {
      const nextItems = await ORDER.find(findQuery)
        .skip(skip + limit)
        .limit(1)
        .exec();
      hasNext = nextItems.length > 0;
    }

    return { orders, hasNext };
  };

  /**
   * Get order by ID
   * @param {string} id - The ID of the order
   * @returns {Promise<IOrder | null>}
   */
  const getSingleOrder = async (id: string): Promise<IOrder | null> => {
    const order = await ORDER.findOne({ orderId: id }).exec();
    return order;
  };

  /**
   * Get order by _id
   * @param {string} id - The ID of the order
   * @returns {Promise<IOrder | null>}
   */
  const getSingleOrderById = async (id: string): Promise<IOrder | null> => {
    const order = await ORDER.findOne({ _id: new Types.ObjectId(id) }).exec();
    return order;
  };

  const getSingleOrderForAdmin = async (id: string): Promise<IOrder | null> => {
    const order = await ORDER.findOne({ orderId: id })
    .populate({ path: 'userId', select:'_id name profileImageUrl email countryCode mobileNumber'})
    .exec();
    return order;
  };

  /**
   * Get all admin with pagination and search functionality0
   * @param {string} userId
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {string} searchTag - Search term
   * @param {string} contentType - Content type to filter by
   * @returns {Promise<{ products: IProduct[]; hasNext: boolean }>}
   */
  const getAllOrdersUser = async (userId: string, pageNumber: string, pageSize: string, searchTag: string, orderStatus: string) => {
    let skip = 0;
    let limit = 12;
    let hasNext = false;

    if (pageSize) limit = parseInt(pageSize);
    if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

    // Define find query
    let findQuery: any = {
      documentStatus: true,
      orderStatus: { $ne: 'pending' },
      createdUser: userId,
    };

    // Apply searchTag for text fields
    if (searchTag) {
      const searchOption = {
        $or: [
          { orderStatus: { $regex: searchTag, $options: 'i' } },
          { paymentStatus: { $regex: searchTag, $options: 'i' } },
          { paymentMode: { $regex: searchTag, $options: 'i' } },
          { unitQuantity: { $regex: searchTag, $options: 'i' } },
        ],
      };
      Object.assign(findQuery, searchOption);

      // Convert searchTag to number for numeric fields
      const numericSearchTag = parseFloat(searchTag);
      if (!isNaN(numericSearchTag)) {
        findQuery.$or.push({ grandTotal: numericSearchTag });
      }
    }

    // Apply contentType filter
    const contentTypeValues = ['accepted', 'packed', 'dispatched', 'delivered', 'cancelled'];
    if (orderStatus && contentTypeValues.includes(orderStatus)) {
      findQuery.orderStatus = orderStatus;
    }

    // Fetch products with all fields
    const orders = await ORDER.find(findQuery).sort({ createdAt: -1 }).skip(skip).limit(limit).exec();

    if (orders.length === limit) {
      const nextOrders = await ORDER.find(findQuery)
        .skip(skip + limit)
        .limit(1)
        .exec();
      hasNext = nextOrders.length > 0;
    }

    return { orders, hasNext };
  };

  /**
   * Get all admin with pagination and search functionality0
   * @param {string} adminId
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {string} searchTag - Search term
   * @param {string} orderStatus - Content type to filter by
   * @param {string} fromDate - Content type to filter by
   * @param {string} toDate - Content type to filter by
   * @returns {Promise<{ products: IProduct[]; hasNext: boolean }>}
   */
  const getAllOrders = async (adminId: string, pageNumber: string, pageSize: string, searchTag: string, orderStatus: string, fromDate: string, toDate: string) => {
    let skip = 0;
    let limit = 12;
    let hasNext = false;

    if (pageSize) limit = parseInt(pageSize);
    if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

    // Define find query
    let findQuery: any = {
      documentStatus: true,
      orderStatus: { $ne: 'pending' }
    };

    // Apply searchTag for text fields
    if (searchTag) {
      const searchOption = {
        $or: [
          { orderId: { $regex: searchTag, $options: 'i' } },
          { orderStatus: { $regex: searchTag, $options: 'i' } },
          { paymentStatus: { $regex: searchTag, $options: 'i' } },
          { paymentMode: { $regex: searchTag, $options: 'i' } },
          { unitQuantity: { $regex: searchTag, $options: 'i' } },
        ],
      };
      Object.assign(findQuery, searchOption);

      // Convert searchTag to number for numeric fields
      const numericSearchTag = parseFloat(searchTag);
      if (!isNaN(numericSearchTag)) {
        findQuery.$or.push({ grandTotal: numericSearchTag });
      }
    }

    if (fromDate) {
      const dateFrom = new Date(fromDate);
      dateFrom.setHours(0, 0, 0, 0);

      findQuery.createdAt = {
        $gte: dateFrom,
      };
    }

    if (toDate) {
      const dateTo = new Date(toDate);
      dateTo.setHours(23, 59, 59, 999);

      findQuery.createdAt = {
        $lte: dateTo,
      };
    }

    if (fromDate && toDate) {
      const dateFrom = new Date(fromDate);
      dateFrom.setHours(0, 0, 0, 0);
      const dateTo = new Date(toDate);
      dateTo.setHours(23, 59, 59, 999);

      findQuery.createdAt = {
        $gte: dateFrom,
        $lte: dateTo,
      };
    }


    // Apply contentType filter
    const orderStatusValues = ['accepted', 'packed', 'dispatched', 'delivered', 'returned', 'cancelled'];
    if (orderStatus && orderStatusValues.includes(orderStatus)) {
      findQuery.orderStatus = orderStatus;
    }

    // Fetch products with all fields
    const orders = await ORDER.find(findQuery).
    populate({ path: 'userId', select:'_id name profileImageUrl email countryCode mobileNumber'}).
    sort({ createdAt: -1 }).skip(skip).limit(limit).exec();

    const count = await ORDER.countDocuments(findQuery)

    if (orders.length === limit) {
      const nextOrders = await ORDER.find(findQuery)
        .skip(skip + limit)
        .limit(1)
        .exec();
      hasNext = nextOrders.length > 0;
    }

    return { orders, count, hasNext };
  };

  /**
   * Cancel an order by updating its status to "Cancelled"
   * @param {string} orderId - The ID of the order to be canceled
   * @param {string} userId - The ID of the user requesting the cancellation
   * @param {string} reason
   * @returns {Promise<OrderEntity>}
   */
  const cancelOrder = async (orderId: string, userId: string, reason: string): Promise<any> => {
    const order = await ORDER.findOneAndUpdate(
      { orderId: orderId, createdUser: userId, documentStatus: true },
      { orderStatus: 'cancelled', dateOrderCancelled: new Date(), cancellationReason: reason },
      { new: true },
    );

    return order;
  };

  /**
   * Get all cancellation reasons
   * @returns {Promise<ICancellationReason[]>}
   */
  const getCancellationReason = async (): Promise<ICancellationReason[]> => {
    const cancellationReasons = await CANCELLATION_REASON.find();
    return cancellationReasons;
  };

  /**
   * updateOrderStatus
   * @param {string} orderId - The ID of the order to be canceled
   * @returns {Promise<OrderEntity>}
   */
  const updateOrderStatus = async (orderId: string, status: OrderStatus): Promise<any> => {
    let updateData = { orderStatus: status }
    switch (status) {
      case 'accepted':
        Object.assign(updateData, { dateOrderAccepted: new Date() });
        break;
      case 'packed':
        Object.assign(updateData, { dateOrderPacked: new Date() });
        break;
      case 'dispatched':
        Object.assign(updateData, { dateOrderDispatched: new Date() });
        break;
      case 'delivered':
        Object.assign(updateData, { dateOrderDelivered: new Date() });
        break;
      case 'cancelled':
        Object.assign(updateData, { dateOrderCancelled: new Date() });
        break;
      case 'returned':
        Object.assign(updateData, { dateOrderReturned: new Date() });
        break;
    }
    const order = await ORDER.findOneAndUpdate({ _id: orderId, documentStatus: true }, updateData, { new: true });

    return order;
  };

  /**
   * Add a new cancellation reason to the repository
   * @param {CancellationReasonEntity} cancellationReasonEntity - The entity to be added
   * @returns {Promise<CancellationReasonEntity>}
   */
  const addCancellationReason = async (cancellationReasonEntity: CancellationReasonEntity): Promise<CancellationReasonEntity> => {
    const savedReason = new CANCELLATION_REASON(cancellationReasonEntity);
    const savedOrder = await savedReason.save();
    return savedOrder;
  };
  return {
    createOrder,
    getOrdersByUserId,
    getAllOrdersUser,
    getAllOrders,
    getSingleOrder,
    cancelOrder,
    getCancellationReason,
    updateOrderStatus,
    addCancellationReason,
    getSingleOrderForAdmin,
    getSingleOrderById
  };
};

export default orderRepositoryImpl;
