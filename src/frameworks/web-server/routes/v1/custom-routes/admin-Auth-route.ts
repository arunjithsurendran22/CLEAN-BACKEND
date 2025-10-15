import { Router } from 'express';
import authController from '../../../../../adapters/controllers/admin-Auth-controller';
import authRepositoryInit from '../../../../../application/repositories/admin/admin-Auth-repository-init';
import authRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/admin/admin-Auth-RepositoryImpl';

const adminRouter = (router: Router) => {
  const controller = authController(authRepositoryInit, authRepositoryImpl);

  router.route('/registerAdmin').post(controller.addAdmin);
  router.route('/adminLogin').post(controller.adminLogin);

  return router;
};

export default adminRouter;
