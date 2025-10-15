import { Router } from 'express';
import notificationController from '../../../../../adapters/controllers/notification-controller';
import notificationRepositoryInt from '../../../../../application/repositories/notification-repository-init';
import notificationRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/notification-repository-impl';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';

const notificationRouter = (router: Router) => {
  const controller = notificationController(notificationRepositoryInt, notificationRepositoryImpl);

  // USERS
  router.route('/users/notifications').get(verifyUser, controller.getNotifications);

  return router;
};

export default notificationRouter;
