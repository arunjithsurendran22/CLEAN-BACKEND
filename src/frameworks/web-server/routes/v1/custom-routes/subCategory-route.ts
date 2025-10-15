import { Router } from 'express';
import subCategoryController from '../../../../../adapters/controllers/subCategory-controller';
import subCategoryRepositoryInt from '../../../../../application/repositories/subcategory/subCategory-repository-Int';
import subCategoryRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/subCategory/subCategory-repository-Impl';
import { verifyAdminToken } from '../../../../../middlewares/auth/verify-admin-token';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';
import categoryRepositoryInt from '../../../../../application/repositories/category/category-repository-int';
import categoryRepositoryImpl from '../../../../database/mongodb/repositories/category/category-repository-impl';

const subCategoryRoute = (router: Router) => {
  const controller = subCategoryController(subCategoryRepositoryInt, subCategoryRepositoryImpl, categoryRepositoryInt, categoryRepositoryImpl);

  // ADMIN
  router.route('/create-subcategory').post(verifyAdminToken, controller.createSubCategory);
  router.route('/get-all-subcategory').get(verifyAdminToken, controller.getSubCategory);
  router.route('/update-subcategory/:id').put(verifyAdminToken, controller.updateSubCategory);
  router.route('/delete-subcategory/:id').delete(verifyAdminToken, controller.deleteSubCategory);

  // USERS
  router.route('/users/get-all-subcategories').get(verifyUser, controller.getSubCategoryUsers);

  return router;
};

export default subCategoryRoute;
