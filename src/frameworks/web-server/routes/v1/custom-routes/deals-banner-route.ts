import { Router } from "express";
import dealsBannerController from "../../../../../adapters/controllers/deals-banner-controller";
import dealsBannerRepositoryInit from "../../../../../application/repositories/deals-banner-repository-init";
import dealsBannerRepositoryImpl from "../../../../database/mongodb/repositories/deals-banner-repository-impl";
import { verifyAdminToken } from "../../../../../middlewares/auth/verify-admin-token";

const dealsBannerRouter = (router: Router) => {

    const controller = dealsBannerController(
        dealsBannerRepositoryInit, dealsBannerRepositoryImpl,
    );
    //admin routes
    router.route('/add-deals-banner').post(verifyAdminToken, controller.createBanner);
    router.route('/update-deals-banner/:id').put(verifyAdminToken, controller.updateBanner);
    router.route('/delete-deals-banner/:id').delete(verifyAdminToken, controller.removeBanner);
    router.route('/get-all-deals-banners').get(verifyAdminToken , controller.getBanners);
    //user routes
    router.route('/get-deals-banners').get(controller.getBannersForUser);

    return router;
}

export default dealsBannerRouter;