import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import AdsEntity from "../../entities/ads-entity";
import createNewAd from "../../application/use-cases/ad/create";
import updateAdData from "../../application/use-cases/ad/update";
import removeAdData from "../../application/use-cases/ad/delete";
import getAllAds from "../../application/use-cases/ad/get-all";
import getAllPendingAndWatchedAds from "../../application/use-cases/ad/get-all-pending-and-watched";
import AdViewEntity from "../../entities/ads-view-entity";
import markAdAsRead from "../../application/use-cases/ad/mark-as-viewed";
import getAdRevenueAnalytics from "../../application/use-cases/ad/get-analytics";

const adsController = (
    adsRepositoryInit: any,
    adsRepositoryImpl: any,
    adsViewRepositoryInit: any,
    adsViewRepositoryImpl: any,
    promotionWalletRepositoryInit: any,
    promotionWalletRepositoryImpl: any,
    userRepositoryInit: any,
    userRepositoryImpl: any,
    packagePurchaseRepositoryInit: any,
    packagePurchaseRepositoryImpl: any,

) => {

    //initialize repository
    const repository = adsRepositoryInit(adsRepositoryImpl());
    const adsViewRepository = adsViewRepositoryInit(adsViewRepositoryImpl());
    const promotionWalletRepository = promotionWalletRepositoryInit(promotionWalletRepositoryImpl());
    const userRepository = userRepositoryInit(userRepositoryImpl());
    const packagePurchaseRepository = packagePurchaseRepositoryInit(packagePurchaseRepositoryImpl());

    /**
     * Create new ad. controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const createAd = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const obj = req.body;
            const adData = await createNewAd(obj, repository);
            //send response
            let adDataResponse: ApiResponse<{ adData: AdsEntity }> = new ApiResponse<{ adData: AdsEntity }>({ adData: adData }, 201, "Success!");
            res.json(adDataResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Update ad. controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const updateAd = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const obj = req.body;
            const id = req.params.id as string;
            const adData = await updateAdData(id, obj, repository);
            //send response
            let adDataResponse: ApiResponse<{ adData: AdsEntity }> = new ApiResponse<{ adData: AdsEntity }>({ adData: adData }, 200, "Success!");
            res.json(adDataResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Remove ad. controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const removeAd = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id as string;
            await removeAdData(id, repository);
            //send response
            let adDataResponse: ApiResponse<{}> = new ApiResponse<{}>({}, 200, "Success!");
            res.json(adDataResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Get All Ads for admin 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getAds = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let pageNumber: string = "";
            let pageSize: string = "";
            let searchTag: string = "";
            let fromDate: string = "";
            let toDate: string = "";
            let contentType: string = "";

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string
            if (req.query.pageSize) pageSize = req.query.pageSize as string
            if (req.query.searchTag) searchTag = req.query.searchTag as string
            if (req.query.fromDate) fromDate = req.query.fromDate as string
            if (req.query.toDate) fromDate = req.query.toDate as string
            if(req.query.contentType) contentType = req.query.contentType as string;


            let ads = await getAllAds(pageNumber, pageSize, searchTag, contentType, fromDate, toDate, repository);
            //send response
            let adsResponse: ApiResponse<{ ads: AdsEntity[], count: number, hasNext: boolean }> = new ApiResponse<{ ads: AdsEntity[], count: number, hasNext: boolean }>(ads, 200, "Success!");
            res.json(adsResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get all available ads for customer
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getAdsPendingAndWatched = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let userId = req.body.loginUserId as string;
            let ads = await getAllPendingAndWatchedAds(userId, repository);
            //send response
            let adsResponse: ApiResponse<{ adsWatched: AdsEntity[], adsPending: AdsEntity[], countWatched: number, countPending: number }> = new ApiResponse<{ adsWatched: AdsEntity[], adsPending: AdsEntity[], countWatched: number, countPending: number }>(ads, 200, "Success!");
            res.json(adsResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Mark an as viewed
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const markAsViewed = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {

            let userId = req.body.loginUserId as string;
            let adId = req.params.id as string;
            let watched = await markAdAsRead(
                userId,
                adId,
                repository,
                adsViewRepository,
                promotionWalletRepository,
                userRepository,
                packagePurchaseRepository);
            let adDataResponse: ApiResponse<{ watched: AdViewEntity }> = new ApiResponse<{ watched: AdViewEntity }>({ watched: watched }, 201, "Success!");
            res.json(adDataResponse);

        } catch (e) {
            next(e);
        }
    }

    const getAnalytics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {

            let userId = req.body.loginUserId as string;
            let revenueAnalytics = await getAdRevenueAnalytics(
                userId,
                promotionWalletRepository,
                );
            let adDataResponse: ApiResponse<{adRevenueAnalyticsWeekly: any}> = new ApiResponse<{adRevenueAnalyticsWeekly: any}>({adRevenueAnalyticsWeekly: revenueAnalytics}, 201, "Success!");
            res.json(adDataResponse);

        } catch (e) {
            next(e);
        }
    }

    return {
        createAd,
        updateAd,
        removeAd,
        getAds,
        getAdsPendingAndWatched,
        markAsViewed,
        getAnalytics
    }
}

export default adsController;
