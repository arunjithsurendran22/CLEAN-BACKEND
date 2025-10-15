import { Router } from 'express';
import promocodeController from '../../../../../adapters/controllers/promocode-controller';
import promocodeRepositoryInt from '../../../../../application/repositories/promocode-repository-init';
import promocodeRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/promocode-repository-impl';
import { verifyAdminToken } from '../../../../../middlewares/auth/verify-admin-token';
import promocodeClaimRepositoryInt from '../../../../../application/repositories/promocode-claim-init';
import promocodeClaimRepositoryImpl from '../../../../database/mongodb/repositories/promocode-claim-impl';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';

const promocodeRouter = (router: Router) => {
  const controller = promocodeController(promocodeRepositoryInt, promocodeRepositoryImpl, promocodeClaimRepositoryInt, promocodeClaimRepositoryImpl);

  // ADMIN ROUTES
  router.route('/admin/promocode-create').post(verifyAdminToken, controller.createPromocode);
  router.route('/admin/promocode-update/:id').put(verifyAdminToken, controller.updatePromocode);
  router.route('/admin/promocode-delete/:id').delete(verifyAdminToken, controller.deletePromocode);
  router.route('/admin/promocodes-getAll').get(verifyAdminToken, controller.getPromocodes);
  router.route('/admin/promocode-details/:id').get(verifyAdminToken, controller.getSinglePromocodeAdmin);

  // USER ROUTES
  router.route('/user/get-all-promocodes').get(controller.getPromocodesUser);
  router.route('/user/promocode-details/:id').get(controller.getSinglePromocode);
  router.route('/user/promocodes-home-page/get-all').get(controller.getPromocodesHomePage);

  router.route('/user/claim-promocode/:promocode').post(verifyUser,controller.claimePromocode);

  return router;
};

export default promocodeRouter;
