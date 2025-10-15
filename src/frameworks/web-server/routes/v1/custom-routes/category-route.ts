import { Router } from 'express';
import categoryController from '../../../../../adapters/controllers/category-controller';
import categoryRepositoryInt from '../../../../../application/repositories/category/category-repository-int';
import categoryRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/category/category-repository-impl';
import { verifyAdminToken } from '../../../../../middlewares/auth/verify-admin-token';


const categoryRouter = (router: Router) => {
  const controller = categoryController(categoryRepositoryInt, categoryRepositoryImpl);

  //ADMIN
  router.route('/create-category').post(verifyAdminToken, controller.createCategory);
  router.route('/get-category').get(verifyAdminToken, controller.getCategory);
  router.route('/update-category/:id').put(verifyAdminToken, controller.updateCategory);
  router.route('/delete-category/:id').delete(verifyAdminToken, controller.deleteCategory);
  //USERS
  router.route('/get-all-categories').get( controller.getCategoryUsers);
  return router;
};

export default categoryRouter;
