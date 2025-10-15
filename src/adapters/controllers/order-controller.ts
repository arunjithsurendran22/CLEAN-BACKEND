import { Request, Response, NextFunction } from 'express';
import createOrderUseCase from '../../application/use-cases/order/create';
import getSingleOrderUseCase from '../../application/use-cases/order/findOne';
import ERROR from '../../frameworks/web-server/http-error';
import ApiResponse from '../models/api-response';
import OrderEntity from '../../entities/order/order-entity';
import verifyOrderUseCase from '../../application/use-cases/order/verifyOrder';
import getAllOrdersAdminUseCase from '../../application/use-cases/order/findAllAdmin';
import getAllOrdersUserUseCase from '../../application/use-cases/order/findAllUser';
import cancelOrderUseCase from '../../application/use-cases/order/cancel';
import updateOrderStatusUseCase from '../../application/use-cases/order/orderStatus';
import addCancellationReasonUseCase from '../../application/use-cases/order/createReson';
import getCancellationReasonUseCase from '../../application/use-cases/order/cancellationReason';
import getSingleOrderForAdminUseCase from '../../application/use-cases/order/findOneAdmin';

const orderController = (
  orderRepositoryInt: any,
  orderViewRepositoryInt: any,
  orderRepositoryImpl: any,
  orderViewRepositoryImpl: any,
  userRepositoryInit: any,
  userRepositoryImpl: any,
  promocodeRepositoryInt: any,
  promocodeRepositoryImpl: any,
  promocodeClaimRepositoryInt: any,
  promocodeClaimRepositoryImpl: any,
  cartRepositoryInt: any,
  cartRepositoryImpl: any,
  notificationRepositoryInit: any,
  notificationRepositoryImpl: any,
  userNodeRepositoryInit: any,
  userNodeRepositoryImpl: any,
  pvLogRepositoryInit: any,
  pvLogRepositoryImpl: any,
  RazorpayService: any,
) => {
  const repository = orderRepositoryInt(orderRepositoryImpl());
  const orderViewRepository = orderViewRepositoryInt(orderViewRepositoryImpl());
  const userRepository = userRepositoryInit(userRepositoryImpl());
  const promocodeRepository = promocodeRepositoryInt(promocodeRepositoryImpl());
  const promocodeClaimRepository = promocodeClaimRepositoryInt(promocodeClaimRepositoryImpl());
  const cartRepository = cartRepositoryInt(cartRepositoryImpl());
  const notificationRepository = notificationRepositoryInit(notificationRepositoryImpl());
  const userNodeRepository = userNodeRepositoryInit(userNodeRepositoryImpl());
  const pvLogRepository = pvLogRepositoryInit(pvLogRepositoryImpl());
  

  const createOrderPayment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const orderData = req.body;

      console.log("orderData",orderData);
      
      const userId = orderData.loginUserId;
      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const newOrder = await createOrderUseCase(
        orderData,
        repository,
        userId,
        orderViewRepository,
        userRepository,
        promocodeRepository,
        promocodeClaimRepository,
        RazorpayService,
      );
      const apiResponse: ApiResponse<{ order: OrderEntity }> = new ApiResponse<{ order: OrderEntity }>(
        { order: newOrder },
        201,
        'Order created successfully!',
      );
      console.log("newOrder",newOrder);
      
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * This API will be called after the payment completion from the client side
   * @param { Request } req
   * @param { Response } res
   * @param { Next } next
   */
  const verifyOrderPayment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Extract the necessary data from the request body and headers
      const userId = req.body.loginUserId as string;
      const order_id = req.body.order_id;
      const receipt = req.body.receipt;
      const payment_id = req.body.payment_id;
      const razorpay_signature = req.body.razorpay_signature;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      // Validate the input
      if (!order_id || !payment_id || !receipt) {
        throw new ERROR.BadRequestError('Missing required parameters');
      }

      // Verify the order using the use case
      const orderDetails = await verifyOrderUseCase(userId, orderViewRepository, promocodeRepository, promocodeClaimRepository, cartRepository, notificationRepository, order_id, receipt,  payment_id, razorpay_signature, RazorpayService);

      // Prepare and send the API response
      const apiResponse: ApiResponse<{ orderDetails: any }> = new ApiResponse<{ orderDetails: any }>(
        { orderDetails },
        200,
        'Payment verification successful!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getSingleOrder
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getSingleOrder = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = req.body.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const order = await getSingleOrderUseCase(id, repository);

      if (!order) {
        throw new ERROR.NotFoundError('Order not found');
      }

      const apiResponse: ApiResponse<{ order: OrderEntity }> = new ApiResponse<{ order: OrderEntity }>({ order }, 200, 'Order fetched successfully!');
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

   /**
   * getSingleOrder
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
   const getSingleOrderForAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const order = await getSingleOrderForAdminUseCase(id, repository);
      if (!order) {
        throw new ERROR.NotFoundError('Order not found');
      }

      const apiResponse: ApiResponse<{ order: OrderEntity }> = new ApiResponse<{ order: OrderEntity }>({ order }, 200, 'Order fetched successfully!');
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getOrdersByUserId
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getAllOrdersUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.body.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      let pageNumber: string = '';
      let pageSize: string = '';
      let searchTag: string = '';
      let orderStatus: string = '';

      if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
      if (req.query.pageSize) pageSize = req.query.pageSize as string;
      if (req.query.searchTag) searchTag = req.query.searchTag as string;
      if (req.query.orderStatus) orderStatus = req.query.orderStatus as string;

      const orders = await getAllOrdersUserUseCase(userId, pageNumber, pageSize, searchTag, orderStatus, repository);
      let apiResponse: ApiResponse<{ orders: OrderEntity[]; hasNext: boolean }> = new ApiResponse<{
        orders: OrderEntity[];
        hasNext: boolean;
      }>(orders, 200, 'Success!');

      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  // ********************************ADMIN*******************************************
  /**
   * getOrdersByUserId
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getAllOrdersAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const adminId = req.body.adminId;

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      let pageNumber: string = '';
      let pageSize: string = '';
      let searchTag: string = '';
      let orderStatus: string = '';
      let fromDate: string = "";
      let toDate: string = "";

      if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
      if (req.query.pageSize) pageSize = req.query.pageSize as string;
      if (req.query.searchTag) searchTag = req.query.searchTag as string;
      if (req.query.orderStatus) orderStatus = req.query.orderStatus as string;
      if (req.query.fromDate) fromDate = req.query.fromDate as string;
      if (req.query.toDate) toDate = req.query.toDate as string;

      const orders = await getAllOrdersAdminUseCase(adminId, pageNumber, pageSize, searchTag, orderStatus, fromDate, toDate, repository);
      let apiResponse: ApiResponse<{ orders: OrderEntity[]; count: number, hasNext: boolean }> = new ApiResponse<{
        orders: OrderEntity[];
        count: number,
        hasNext: boolean;
      }>(orders, 200, 'Success!');

      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Cancel an order by the user
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const userCancelOrder = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.body.loginUserId;
      const orderId = req.params.id;
      const reasonId = req.body.reasonId as string;

      if (!userId) {
        throw new Error('Unauthorized');
      }

      const cancelledOrder = await cancelOrderUseCase(orderId, userId, reasonId, orderViewRepository, repository);
      const apiResponse = {
        status: 201,
        message: 'Order cancelled successfully!',
        data: { order: cancelledOrder },
      };
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get all cancellation reasons
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getCancellationReason = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.body.loginUserId;

      if (!userId) {
        throw new Error('Unauthorized');
      }

      const cancellationReasons = await getCancellationReasonUseCase(repository);
      const apiResponse = {
        status: 200,
        message: 'Cancellation reasons retrieved successfully!',
        data: { reasons: cancellationReasons },
      };
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Admin: Update the status of an order
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const updateOrderStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const orderId = req.params.id;
      const status = req.body.status;

      const updatedOrder = await updateOrderStatusUseCase(orderId, status, repository, userRepository, userNodeRepository, pvLogRepository);
      const apiResponse = {
        status: 200,
        message: 'Order status updated successfully!',
        data: { order: updatedOrder },
      };
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Admin: Add a new cancellation reason
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const addCancellationReason = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { reason } = req.body;
      const adminId = req.body.adminId;

      if (!adminId) {
        throw new Error('Unauthorized');
      }

      const newReason = await addCancellationReasonUseCase(reason, adminId, repository);
      const apiResponse = {
        status: 201,
        message: 'Cancellation reason added successfully!',
        data: { reason: newReason },
      };
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  return {
    createOrderPayment,
    verifyOrderPayment,
    getAllOrdersUser,
    getSingleOrder,
    getAllOrdersAdmin,
    userCancelOrder,
    getCancellationReason,
    updateOrderStatus,
    addCancellationReason,
    getSingleOrderForAdmin
  };
};

export default orderController;
