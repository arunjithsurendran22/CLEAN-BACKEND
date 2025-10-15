import { Router } from 'express';
import promotionWalletController from '../../../../../adapters/controllers/promotion-wallet-controller';
import promotionWalletRepositoryInt from '../../../../../application/repositories/promotion-wallet-repository-init';
import promotionWalletRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/promotion-wallet-repository-impl';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';
import walletRepositoryInit from '../../../../../application/repositories/wallet-repository-init';
import walletRepositoryImpl from '../../../../database/mongodb/repositories/wallet-repository-impl';
import userRepositoryInit from '../../../../../application/repositories/user-repository-init';
import userRepositoryImpl from '../../../../database/mongodb/repositories/user-repository-impl';

const promotionWalletRouter = (router: Router) => {
  const controller = promotionWalletController(
    promotionWalletRepositoryInt, promotionWalletRepositoryImpl,
    walletRepositoryInit, walletRepositoryImpl,
    userRepositoryInit, userRepositoryImpl
  );
  
  // USERS
  router.route('/users/promotion-wallet-transactions').get(verifyUser, controller.getPromotionWalletListing);
  router.route('/users/withdraw-from-promotion-wallet').post(verifyUser, controller.withdrawFromPromotionWallet);
  return router;
};

export default promotionWalletRouter;