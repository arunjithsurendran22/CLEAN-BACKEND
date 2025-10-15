import { Router } from 'express';
import bankAccountController from '../../../../../adapters/controllers/bank-account-controller';
import bankAccountRepositoryInt from '../../../../../application/repositories/bank-account-repository-init';
import bankAccountRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/bank-account-repository-impl';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';

const bankAccountRouter = (router: Router) => {
  const controller = bankAccountController(bankAccountRepositoryInt, bankAccountRepositoryImpl);

  // USERS
  router.route('/create-bank-account').post(verifyUser, controller.addBankAccount);
  router.route('/bank-accounts').get(verifyUser, controller.getBankAccounts);
  router.route('/bank-account-details/:id').get(verifyUser, controller.getBankAccountDetails);
  router.route('/update-bank-account/:id').put(verifyUser, controller.updateBankAccount);
  router.route('/delete-bank-account/:id').delete(verifyUser, controller.removeBankAccount);
  router.route('/set-account-as-primary/:id').put(verifyUser, controller.updateAccountAsPrimary);

  return router;
};

export default bankAccountRouter;
