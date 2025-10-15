import { Router } from "express";
import authController from "../../../../../adapters/controllers/auth-controller";
import authRepositoryInit from "../../../../../application/repositories/auth-repository-init";
import authRepositoryImpl from "../../../../database/mongodb/repositories/auth-repository-impl";
import tokenRepositoryInit from "../../../../../application/repositories/token-repository-init";
import tokenRepositoryImpl from "../../../../database/mongodb/repositories/token-repository-impl";
import userNodeRepositoryInit from "../../../../../application/repositories/user-node-repository-init";
import userNodeRepositoryImpl from "../../../../database/mongodb/repositories/user-node-repository-impl";
import settingsRepositoryInit from "../../../../../application/repositories/settings-repository-init";
import settingsRepositoryImpl from "../../../../database/mongodb/repositories/settings-repository-impl";
import pvLogRepositoryInit from "../../../../../application/repositories/pv-log-repository-init";
import pvLogRepositoryImpl from "../../../../database/mongodb/repositories/pv-log-repository-impl";

const authRouter = (router: Router) => {

    const controller = authController(
        authRepositoryInit, authRepositoryImpl,
        tokenRepositoryInit, tokenRepositoryImpl,
        userNodeRepositoryInit, userNodeRepositoryImpl,
        settingsRepositoryInit, settingsRepositoryImpl,
        pvLogRepositoryInit, pvLogRepositoryImpl
    );
    router.route('/login').post(controller.authenticateUser);
    router.route('/logout').post(controller.logOut);
    router.route('/refresh-tokens').post(controller.refreshTokens);
    router.route('/check-user-exists').post(controller.checkUserExists);
    router.route('/calculate-revenue').get(controller.calculateRevenue);
    router.route('/calculate-month-revenue').get(controller.calculateMonthRevenue);
    router.route('/traverse-team').get(controller.traverseTeam);
    router.route('/find-team').get(controller.findTeam);
    router.route('/find-grouped-pv').get(controller.calculateGroupedPV);

    router.route('/add-node').post(controller.createNode);


    return router;
}

export default authRouter;