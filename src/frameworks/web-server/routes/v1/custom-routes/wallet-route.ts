import { Router } from 'express';
import walletController from '../../../../../adapters/controllers/wallet-controller';
import walletRepositoryInt from '../../../../../application/repositories/wallet-repository-init';
import walletRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/wallet-repository-impl';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';
import { verifyAdminToken } from '../../../../../middlewares/auth/verify-admin-token';
import userRepositoryInit from '../../../../../application/repositories/user-repository-init';
import userRepositoryImpl from '../../../../database/mongodb/repositories/user-repository-impl';

const walletRouter = (router: Router) => {
  const controller = walletController(walletRepositoryInt, walletRepositoryImpl, 
    userRepositoryInit, userRepositoryImpl
  );
  
  // USERS
  router.route('/users/wallet-transactions').get(verifyUser, controller.getWalletListing);
  //admin
  router.route('/admin/get-wallet-transactions').get(verifyAdminToken, controller.getWalletListingAdmin);
  router.route('/admin/withdraw-from-user-wallet').post(verifyAdminToken, controller.withdrawFromWalletAdmin);


  return router;
};

export default walletRouter;
