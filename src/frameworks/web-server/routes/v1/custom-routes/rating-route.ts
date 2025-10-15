import { Router } from 'express';
import ratingRouteController from '../../../../../adapters/controllers/rating-controller';
import ratingRouteRepositoryInt from '../../../../../application/repositories/rating-repository-init';
import ratingRouteRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/rating-repository-impl';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';

const ratingRouter = (router: Router) => {
  const controller = ratingRouteController(ratingRouteRepositoryInt, ratingRouteRepositoryImpl);

  // USERS
  router.route('/users/add-rating').post(verifyUser, controller.addRating);
  router.route('/users/get-ratings/:productId').get(verifyUser,controller.getProductRatings);
  return router;
};

export default ratingRouter;
