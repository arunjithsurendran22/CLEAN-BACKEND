import { Router } from "express";
import adsController from "../../../../../adapters/controllers/ads-controller";
import adsRepositoryInit from "../../../../../application/repositories/ad-repository-init";
import adsRepositoryImpl from "../../../../database/mongodb/repositories/ad-repository-impl";
import adsViewRepositoryInit from "../../../../../application/repositories/ad-view-repository-init";
import adsViewRepositoryImpl from "../../../../database/mongodb/repositories/ad-view-repository-impl";
import promotionWalletRepositoryInit from "../../../../../application/repositories/promotion-wallet-repository-init";
import promotionWalletRepositoryImpl from "../../../../database/mongodb/repositories/promotion-wallet-repository-impl";
import userRepositoryInit from "../../../../../application/repositories/user-repository-init";
import userRepositoryImpl from "../../../../database/mongodb/repositories/user-repository-impl";
import packagePurchaseRepositoryInit from "../../../../../application/repositories/package-purchase-repository-init";
import packagePurchaseRepositoryImpl from "../../../../database/mongodb/repositories/package-purchase-repository-impl";
import { verifyUser } from "../../../../../middlewares/auth/verify-user";
import { verifyAdminToken } from "../../../../../middlewares/auth/verify-admin-token";

const adRouter = (router: Router) => {

    const controller = adsController(
        adsRepositoryInit, adsRepositoryImpl,
        adsViewRepositoryInit, adsViewRepositoryImpl,
        promotionWalletRepositoryInit, promotionWalletRepositoryImpl,
        userRepositoryInit, userRepositoryImpl,
        packagePurchaseRepositoryInit, packagePurchaseRepositoryImpl
    );
    router.route('/create-ad').post(verifyAdminToken, controller.createAd);
    router.route('/update-ad/:id').put(verifyAdminToken, controller.updateAd);
    router.route('/delete-ad/:id').delete(verifyAdminToken, controller.removeAd);
    router.route('/get-ads').get(verifyAdminToken, controller.getAds);
    router.route('/get-ads-pending-and-watched').get(verifyUser, controller.getAdsPendingAndWatched);
    router.route('/mark-as-viewed/:id').put(verifyUser, controller.markAsViewed);
    router.route('/get-ad-revenue-analytics').get(verifyUser, controller.getAnalytics);


    return router;
}

export default adRouter;