import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import authUser from "../../application/use-cases/auth/authenticate-user";
import UserEntity from "../../entities/user-entity";
import saveFcmToken from "../../application/use-cases/auth/save-fcm-token";
import generateAuthTokens from "../../application/use-cases/token/generate-auth-token";
import removeRefreshToken from "../../application/use-cases/token/remove-refresh-token";
import getToken from "../../application/use-cases/token/get-auth-tokens";
import userExists from "../../application/use-cases/auth/user-exists";
import getRevenue from "../../application/use-cases/user-node/revenue";
import UserNodeEntity from "../../entities/user-node-entity";
import insertNewNode from "../../application/use-cases/user-node/insert";
import traverseData from "../../application/use-cases/user-node/traverse";
import getMonthRevenue from "../../application/use-cases/user-node/month-revenue";
import findTeamData from "../../application/use-cases/user-node/findTeam";
import getGroupedPV from "../../application/use-cases/user-node/groupedPV";

const authController = (
    authRepositoryInit: any,
    authRepositoryImpl: any,
    tokenRepositoryInit: any,
    tokenRepositoryImpl: any,
    userNodeRepositoryInit: any,
    userNodeRepositoryImpl: any,
    settingsRepositoryInit: any,
    settingsRepositoryImpl: any,
    pvLogRepositoryInit: any,
    pvLogRepositoryImpl: any
) => {

    //initialize repositories
    const repository = authRepositoryInit(authRepositoryImpl());
    const tokenRepository = tokenRepositoryInit(tokenRepositoryImpl());
    const userNodeRepository = userNodeRepositoryInit(userNodeRepositoryImpl());
    const settingsRepository = settingsRepositoryInit(settingsRepositoryImpl());
    const pvLogRepository = pvLogRepositoryInit(pvLogRepositoryImpl());

    /**
     * Authenticate user
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const authenticateUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const obj = req.body;
            let fcmToken: string = "";
            if (req.headers['fcm-token']) fcmToken = req.headers['fcm-token'] as string;

            //authenticate user
            let user = await authUser(obj, repository, userNodeRepository, settingsRepository);

            //generate tokens
            const tokenData = await generateAuthTokens(user._id, tokenRepository);
            //save fcm token
            if (fcmToken) await saveFcmToken(fcmToken, user._id, repository);
            //send response
            let authUserResponse: ApiResponse<{ user: UserEntity, tokens: any }> = new ApiResponse<{ user: UserEntity, tokens: any }>({ user: user, tokens: tokenData }, 200, "Authentication Success!");
            res.json(authUserResponse);

        } catch (error) {
            next(error);
        }
    }

    /**
     * Check user exists
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const checkUserExists = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const obj = req.body;
            //authenticate user
            let userExistsResponse = await userExists(obj, repository);
            //send response
            let authUserResponse: ApiResponse<{ userExists: boolean }> = new ApiResponse<{ userExists: boolean }>({ userExists: userExistsResponse }, 200, "Success!");
            res.json(authUserResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Logout User by removing refresh token from db.
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const logOut = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            //remove refresh token from db
            await removeRefreshToken(req.body.refreshToken, tokenRepository);
            //send response
            let authUserResponse: ApiResponse<{}> = new ApiResponse<{}>({}, 200, "Log Out success!");
            res.json(authUserResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Refresh tokens
     * @param req
     * @param res
     * @param next
     */
    const refreshTokens = async (req: Request, res: Response, next: NextFunction) => {
        try {
            //get existing token
            const tokenData = await getToken(req.body.refreshToken, tokenRepository);
            //remove existong token
            await removeRefreshToken(req.body.refreshToken, tokenRepository)
            //generate new token
            const tokens = await generateAuthTokens(tokenData.user, tokenRepository);
            //send response
            const apiRespose: ApiResponse<{ tokens: any }> = new ApiResponse<{ tokens: any }>({ tokens: tokens }, 200, "Tokens refreshed successfully!");
            res.json(apiRespose);
        } catch (e) {
            next(e);
        }
    };

    /**
     * calculate revenue
     * @param req 
     * @param res 
     * @param next 
     */
    const calculateRevenue = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            //authenticate user
            let traverseData = await getRevenue(userNodeRepository);
            //send response
            let traversResponse: ApiResponse<{ traverseData: UserNodeEntity }> = new ApiResponse<{ traverseData: UserNodeEntity }>({ traverseData: traverseData }, 200, "Success!");
            res.json(traversResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * calculate revenue
     * @param req 
     * @param res 
     * @param next 
     */
    const calculateGroupedPV = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            //authenticate user
            let traverseData = await getGroupedPV(userNodeRepository);
            //send response
            let traversResponse: ApiResponse<{ traverseData: UserNodeEntity }> = new ApiResponse<{ traverseData: UserNodeEntity }>({ traverseData: traverseData }, 200, "Success!");
            res.json(traversResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * calculate revenue
     * @param req 
     * @param res 
     * @param next 
     */
    const calculateMonthRevenue = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            //authenticate user
            const month = req.query.month ? req.query.month as string : '';
            const year = req.query.year ? req.query.year as string : '';

            let traverseData = await getMonthRevenue(parseInt(month), parseInt(year), userNodeRepository, pvLogRepository);
            //send response
            let traversResponse: ApiResponse<{ traverseData: UserNodeEntity }> = new ApiResponse<{ traverseData: UserNodeEntity }>({ traverseData: traverseData }, 200, "Success!");
            res.json(traversResponse);
        } catch (error) {
            next(error);
        }
    }

    const createNode = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            //authenticate user
            let obj = req.body
            let traverseData = await insertNewNode(obj.userId, obj.parentId, obj.orgId, userNodeRepository);
            //send response
            let traversResponse: ApiResponse<{ traverseData: UserNodeEntity }> = new ApiResponse<{ traverseData: UserNodeEntity }>({ traverseData: traverseData }, 200, "Success!");
            res.json(traversResponse);
        } catch (error) {
            next(error);
        }
    }

    const traverseTeam = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const parentId = req.query.parentId ? req.query.parentId as string : '';
            //authenticate user
            let traverseDataResponse = await traverseData(parentId, userNodeRepository);
            //send response
            let traversResponse: ApiResponse<{ team: UserNodeEntity, memberCount: number }> = new ApiResponse<{ team: UserNodeEntity, memberCount: number }>(traverseDataResponse, 200, "Success!");
            res.json(traversResponse);
        } catch (error) {
            next(error);
        }
    }

    const findTeam = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const parentId = req.query.parentId ? req.query.parentId as string : '';
            const pageNumber = req.query.pageNumber ? req.query.pageNumber as string : '';
            const pageSize = req.query.pageSize ? req.query.pageSize as string : '';
            const searchTag = req.query.searchTag ? req.query.searchTag as string : '';

            //authenticate user
            let traverseDataResponse = await findTeamData(parentId, pageNumber, pageSize, searchTag, userNodeRepository);
            //send response
            let traversResponse: ApiResponse<any> = new ApiResponse<any>(traverseDataResponse, 200, "Success!");
            res.json(traversResponse);
        } catch (error) {
            next(error);
        }
    }



    return {
        checkUserExists,
        authenticateUser,
        logOut,
        refreshTokens,
        calculateRevenue,
        createNode,
        traverseTeam,
        calculateMonthRevenue,
        findTeam,
        calculateGroupedPV
    }

}

export default authController;