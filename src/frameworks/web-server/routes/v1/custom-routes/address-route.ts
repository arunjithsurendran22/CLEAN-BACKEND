import { Router } from 'express';
import addressController from '../../../../../adapters/controllers/address-controller';
import addressRepositoryInt from '../../../../../application/repositories/address-repository-init';
import addressRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/address-repository-impl';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';

const addressRouter = (router: Router) => {
  const controller = addressController(addressRepositoryInt, addressRepositoryImpl);

  // USERS
  router.route('/users/create-address').post(verifyUser, controller.addAddress);
  router.route('/users/addresses').get(verifyUser, controller.getAddressesByUserId);
  router.route('/users/addresses-details/:id').get(verifyUser, controller.getSingleAddress);
  router.route('/users/update-address/:id').put(verifyUser, controller.updateAddress);
  router.route('/users/delete-address/:id').delete(verifyUser, controller.deleteAddress);
  router.route('/users/set-as-primary/:id').put(verifyUser, controller.updateAddressAsPrimary);


  return router;
};

export default addressRouter;
