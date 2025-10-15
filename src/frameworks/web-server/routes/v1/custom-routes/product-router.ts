import { Router } from 'express';
import productRouteController from '../../../../../adapters/controllers/product-controller';
import productRouteRepositoryInt from '../../../../../application/repositories/product/product-repository-int';
import productRouteRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/product/product-repository-impl';
import { verifyAdminToken } from '../../../../../middlewares/auth/verify-admin-token';
import cartRepositoryInt from '../../../../../application/repositories/cart-repository-init';
import cartRepositoryImpl from '../../../../database/mongodb/repositories/cart-repository-impl';
import categoryRepositoryInt from '../../../../../application/repositories/category/category-repository-int';
import categoryRepositoryImpl from '../../../../database/mongodb/repositories/category/category-repository-impl';
import subCategoryRepositoryInt from '../../../../../application/repositories/subcategory/subCategory-repository-Int';
import subCategoryRepositoryImpl from '../../../../database/mongodb/repositories/subCategory/subCategory-repository-Impl';

const productRouter = (router: Router) => {
  const controller = productRouteController(
    productRouteRepositoryInt, 
    productRouteRepositoryImpl,
    cartRepositoryInt,
    cartRepositoryImpl,
    categoryRepositoryInt,
    categoryRepositoryImpl,
    subCategoryRepositoryInt,
    subCategoryRepositoryImpl
  );

  // ADMIN
  router.route('/create-product').post(verifyAdminToken, controller.createProduct);
  router.route('/get-all-products').get(verifyAdminToken, controller.getProducts);
  router.route('/get-product-details-from-admin/:id').get(verifyAdminToken, controller.getProductDetails);
  router.route('/update-product/:id').put(verifyAdminToken, controller.updateProduct);
  router.route('/delete-product/:id').delete(verifyAdminToken, controller.deleteProduct);

  // USERS
  router.route('/users/get-all-products').get(controller.getProductUsers);
  router.route('/users/get-all-products/popular-deals').get(controller.getProductsPopularDeals);
  router.route('/users/get-products-details/:id').get(controller.getProductDetailsUsers);
  router.route('/users/search-products').get(controller.searchProducts);


  return router;
};

export default productRouter;
