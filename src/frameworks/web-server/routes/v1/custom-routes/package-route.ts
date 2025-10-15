import { Router } from "express";
import packageController from "../../../../../adapters/controllers/packages-controller";
import packageRepositoryInit from "../../../../../application/repositories/package-repository-init";
import packageRepositoryImpl from "../../../../database/mongodb/repositories/package-repository-impl";
import userRepositoryInit from "../../../../../application/repositories/user-repository-init";
import userRepositoryImpl from "../../../../database/mongodb/repositories/user-repository-impl";
import packagePurchaseRepositoryInit from "../../../../../application/repositories/package-purchase-repository-init";
import packagePurchaseRepositoryImpl from "../../../../database/mongodb/repositories/package-purchase-repository-impl";
import { verifyUser } from "../../../../../middlewares/auth/verify-user";
import RazorpayService from "../../../../razorpay/razorpay-service";
import { verifyAdminToken } from "../../../../../middlewares/auth/verify-admin-token";

const packageRouter = (router: Router) => {

    const controller = packageController(
        packageRepositoryInit, packageRepositoryImpl,
        userRepositoryInit, userRepositoryImpl,
        packagePurchaseRepositoryInit, packagePurchaseRepositoryImpl,
        RazorpayService
    );
    router.route('/get-all-packages').get(controller.getPackages);
    router.route('/get-package/:id').get(controller.getPackage);
    router.route('/create-package-payment').post(verifyUser, controller.createPaymentForPackagePurchase);
    router.route('/verify-package-payment').post(verifyUser, controller.verifyPaymentForPackagePurchase);
    router.route('/get-purchased-package').get(verifyUser,controller.getPurchasedPackage)

    //Admin
    router.route('/get-package-purchased-by-user').get(verifyAdminToken,controller.getPurchasedPackageForUser)
    return router;
}

export default packageRouter;