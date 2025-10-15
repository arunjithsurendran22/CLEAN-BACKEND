import { Router } from "express";
import userController from "../../../../../adapters/controllers/user-controller";
import userRepositoryInit from "../../../../../application/repositories/user-repository-init";
import userRepositoryImpl from "../../../../database/mongodb/repositories/user-repository-impl";
import { verifyUser } from "../../../../../middlewares/auth/verify-user";
import bankAccountRepositoryInit from "../../../../../application/repositories/bank-account-repository-init";
import bankAccountRepositoryImpl from "../../../../database/mongodb/repositories/bank-account-repository-impl";
import addressRepositoryInt from "../../../../../application/repositories/address-repository-init";
import addressRepositoryImpl from "../../../../database/mongodb/repositories/address-repository-impl";
import { verifyAdminToken } from "../../../../../middlewares/auth/verify-admin-token";
import uploadFromDisk from "../../../../../middlewares/image-upload/uploadFromDisk"


const userRouter = (router: Router) => {

    const controller = userController(
        userRepositoryInit, 
        userRepositoryImpl,
        bankAccountRepositoryInit,
        bankAccountRepositoryImpl,
        addressRepositoryInt,
        addressRepositoryImpl,
        uploadFromDisk
    );
    router.route('/get-profile').get(verifyUser, controller.getUserProfile);
    router.route('/update-profile').put(verifyUser, controller.updateUserProfile);
    router.route('/update-profile-image').put(verifyUser, controller.updateUserProfileImage);
    router.route('/get-referred-list').get(verifyUser, controller.getReferredList);

    //admin
    router.route('/get-user-profiles').get(verifyAdminToken, controller.getUserProfiles);
    router.route('/get-user-profile/:userId').get(verifyAdminToken, controller.getUserProfileFromAdmin);
    router.route('/get-referred-from-admin').get(verifyAdminToken, controller.getReferredListFromAdmin);
    // router.route('/getUserXl').get(controller.viewAllUsersXl)




    return router;
}

export default userRouter;