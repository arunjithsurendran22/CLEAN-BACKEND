import { Router } from 'express';
import orderController from '../../../../../adapters/controllers/order-controller';
import orderRepositoryInt from '../../../../../application/repositories/order-repository-init';
import orderRepositoryImpl from '../../../../database/mongodb/repositories/order/order-repository-impl';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';
import orderViewRepositoryInt from '../../../../../application/repositories/order-view-repository-init';
import orderViewRepositoryImpl from '../../../../database/mongodb/repositories/order/order-view-repository-impl';
import userRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/user-repository-impl';
import RazorpayService from '../../../../razorpay/razorpay-service';
import { verifyAdminToken } from '../../../../../middlewares/auth/verify-admin-token';
import promocodeClaimRepositoryInt from '../../../../../application/repositories/promocode-claim-init';
import promocodeClaimRepositoryImpl from '../../../../database/mongodb/repositories/promocode-claim-impl';
import promocodeRepositoryInt from '../../../../../application/repositories/promocode-repository-init';
import promocodeRepositoryImpl from '../../../../database/mongodb/repositories/promocode-repository-impl';
import userRepositoryInit from '../../../../../application/repositories/user-repository-init';
import cartRepositoryInt from '../../../../../application/repositories/cart-repository-init';
import cartRepositoryImpl from '../../../../database/mongodb/repositories/cart-repository-impl';
import notificationRepositoryInit from '../../../../../application/repositories/notification-repository-init';
import notificationRepositoryImpl from '../../../../database/mongodb/repositories/notification-repository-impl';
import userNodeRepositoryInit from '../../../../../application/repositories/user-node-repository-init';
import userNodeRepositoryImpl from '../../../../database/mongodb/repositories/user-node-repository-impl';
import pvLogRepositoryInit from '../../../../../application/repositories/pv-log-repository-init';
import pvLogRepositoryImpl from '../../../../database/mongodb/repositories/pv-log-repository-impl';

const orderRouter = (router: Router) => {
  const controller = orderController(
    orderRepositoryInt,
    orderViewRepositoryInt,
    orderRepositoryImpl,
    orderViewRepositoryImpl,
    userRepositoryInit,
    userRepositoryImpl,
    promocodeRepositoryInt,
    promocodeRepositoryImpl,
    promocodeClaimRepositoryInt,
    promocodeClaimRepositoryImpl,
    cartRepositoryInt,
    cartRepositoryImpl,
    notificationRepositoryInit,
    notificationRepositoryImpl,
    userNodeRepositoryInit, 
    userNodeRepositoryImpl,
    pvLogRepositoryInit,
    pvLogRepositoryImpl,
    RazorpayService,
  );

  // USERS
  router.route('/users/create-payment').post(verifyUser, controller.createOrderPayment);
  router.route('/users/verify-payment').post(verifyUser, controller.verifyOrderPayment);
  router.route('/users/orders-get-all').get(verifyUser, controller.getAllOrdersUser);
  router.route('/users/orders-details/:id').get(verifyUser, controller.getSingleOrder);
  router.route('/users/orders-cancel/:id').post(verifyUser, controller.userCancelOrder);
  router.route('/users/orders-cancellation/resons').get(verifyUser, controller.getCancellationReason);

  //ADMIN
  router.route('/admin/get-all-orders').get(verifyAdminToken, controller.getAllOrdersAdmin);
  router.route('/admin/orders-status-change/:id').put(verifyAdminToken, controller.updateOrderStatus);
  router.route('/admin/cancellation-reasons/add').post(verifyAdminToken, controller.addCancellationReason);
  router.route('/admin/orders-details/:id').get(verifyAdminToken, controller.getSingleOrderForAdmin);


  return router;
};

export default orderRouter;
