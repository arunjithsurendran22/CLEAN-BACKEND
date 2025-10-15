import { Router } from "express";
import bannerController from "../../../../../adapters/controllers/banner-controller";
import bannerRepositoryInit from "../../../../../application/repositories/banner-repository-init";
import bannerRepositoryImpl from "../../../../database/mongodb/repositories/banner-repository-impl";
import { verifyAdminToken } from "../../../../../middlewares/auth/verify-admin-token";

const bannerRouter = (router: Router) => {

    const controller = bannerController(
        bannerRepositoryInit, bannerRepositoryImpl,
    );
    //admin routes
    router.route('/add-banner').post(verifyAdminToken, controller.createBanner);
    router.route('/update-banner/:id').put(verifyAdminToken, controller.updateBanner);
    router.route('/delete-banner/:id').delete(verifyAdminToken, controller.removeBanner);
    router.route('/get-all-banners').get(verifyAdminToken , controller.getBanners);
    //user routes
    router.route('/get-banners').get(controller.getBannersForUser);

    return router;
}

export default bannerRouter;