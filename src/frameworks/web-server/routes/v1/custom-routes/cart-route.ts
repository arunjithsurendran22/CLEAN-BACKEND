import { Router } from 'express';
import cartController from '../../../../../adapters/controllers/cart-controller';
import cartRepositoryInt from '../../../../../application/repositories/cart-repository-init';
import cartRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/cart-repository-impl';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';
import productRepositoryInt from '../../../../../application/repositories/product/product-repository-int';
import productRepositoryImpl from '../../../../database/mongodb/repositories/product/product-repository-impl';
import categoryRepositoryImpl from '../../../../database/mongodb/repositories/category/category-repository-impl';
import categoryRepositoryInt from '../../../../../application/repositories/category/category-repository-int';
import cartSnapshotController from '../../../../../adapters/controllers/cart-snapshot-controller';
import cartSnapshotRepositoryInt from '../../../../../application/repositories/cart-snapshot-repository-init';
import cartSnapshotRepositoryImpl from '../../../../database/mongodb/repositories/cart-snapshot-repository-impl';

const cartRouter = (router: Router) => {
  const controller = cartController(cartRepositoryInt, cartRepositoryImpl,productRepositoryInt,productRepositoryImpl,categoryRepositoryInt,categoryRepositoryImpl);
  const cartsnapShortController = cartSnapshotController(cartSnapshotRepositoryInt, cartSnapshotRepositoryImpl);

  // USERS
  router.route('/users/add-to-cart').post(verifyUser, controller.addToCart);
  router.route('/users/get-cart').get(verifyUser, controller.getCartByUserId);
  router.route('/users/cart-item-delete/:id').delete(verifyUser, controller.removeCartItem);
  router.route('/users/delete-all-from-cart').delete(verifyUser, controller.removeAllCartItems);
  router.route('/users/cart-total').get(verifyUser, controller.getCartTotal);

  router.route('/user/save-cart-snapshot').post(verifyUser, cartsnapShortController.addCartSnapshot);
  router.route('/user/get-cart-snapshot').get(verifyUser, cartsnapShortController.getCartSnapShotByUserId)


  return router;
};

export default cartRouter;
