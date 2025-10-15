import { Router } from "express";
import salesBannerController from "../../../../../adapters/controllers/sales-banner-controller";
import salesBannerRepositoryInit from "../../../../../application/repositories/sales-banner-repository-init";
import salesBannerRepositoryImpl from "../../../../database/mongodb/repositories/sales-banner-repository-impl";
import { verifyAdminToken } from "../../../../../middlewares/auth/verify-admin-token";

const salesBannerRouter = (router: Router) => {

    const controller = salesBannerController(
        salesBannerRepositoryInit, salesBannerRepositoryImpl,
    );
    //admin routes
    router.route('/add-sales-banner').post(verifyAdminToken, controller.createBanner);
    router.route('/update-sales-banner/:id').put(verifyAdminToken, controller.updateBanner);
    router.route('/delete-sales-banner/:id').delete(verifyAdminToken, controller.removeBanner);
    router.route('/get-all-sales-banners').get(verifyAdminToken , controller.getBanners);
    //user routes
    router.route('/get-sales-banners').get(controller.getBannersForUser);

    return router;
}

export default salesBannerRouter;