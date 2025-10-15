import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import BannerEntity from "../../entities/banner-entity";
import createNewBanner from "../../application/use-cases/banner/create";
import updateBannerData from "../../application/use-cases/banner/update";
import removeBannerData from "../../application/use-cases/banner/delete";
import getAllBanners from "../../application/use-cases/banner/get-all";
import getAllBannersForUser from "../../application/use-cases/banner/get-all-for-user";


const bannerController = (
    bannerRepositoryInit: any,
    bannerRepositoryImpl: any,
) => {

    //initialize repository
    const repository = bannerRepositoryInit(bannerRepositoryImpl());
    /**
     * Create new banner controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const createBanner = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const obj = req.body;
            const bannerData = await createNewBanner(obj, repository);
            //send response
            let bannerDataResponse: ApiResponse<{ bannerData: BannerEntity }> = new ApiResponse<{ bannerData: BannerEntity }>({ bannerData: bannerData }, 201, "Success!");
            res.json(bannerDataResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Update banner controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const updateBanner = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const obj = req.body;
            const id = req.params.id as string;
            const bannerData = await updateBannerData(id, obj, repository);
            //send response
            let bannerDataResponse: ApiResponse<{ bannerData: BannerEntity }> = new ApiResponse<{ bannerData: BannerEntity }>({ bannerData: bannerData }, 200, "Success!");
            res.json(bannerDataResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Remove banner controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const removeBanner = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id as string;
            await removeBannerData(id, repository);
            //send response
            let bannerDataResponse: ApiResponse<{}> = new ApiResponse<{}>({}, 200, "Success!");
            res.json(bannerDataResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Get All Banners for admin 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getBanners = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let pageNumber: string = '';
            let pageSize: string = '';
            let searchTag: string = '';
            let fromDate: string = '';
            let toDate: string = '';
            let archived: string = '';

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
            if (req.query.pageSize) pageSize = req.query.pageSize as string;
            if (req.query.searchTag) searchTag = req.query.searchTag as string;
            if (req.query.fromDate) fromDate = req.query.fromDate as string;
            if (req.query.toDate) toDate = req.query.toDate as string;
            if (req.query.archived) archived = req.query.archived as string;

            let banners = await getAllBanners(pageNumber, pageSize, searchTag, fromDate, toDate, archived, repository);
            //send response
            let adsResponse: ApiResponse<{ banners: BannerEntity[], count: number, hasNext: boolean }> = new ApiResponse<{ banners: BannerEntity[], count: number,  hasNext: boolean }>(banners, 200, "Success!");
            res.json(adsResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get All Banners for user 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getBannersForUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let pageNumber: string = "";
            let pageSize: string = "";

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string
            if (req.query.pageSize) pageSize = req.query.pageSize as string

            let banners = await getAllBannersForUser(pageNumber, pageSize, repository);
            //send response
            let adsResponse: ApiResponse<{ banners: BannerEntity[], hasNext: boolean }> = new ApiResponse<{ banners: BannerEntity[], hasNext: boolean }>(banners, 200, "Success!");
            res.json(adsResponse);
        } catch (error) {
            next(error);
        }
    }

    return {
        createBanner,
        updateBanner,
        removeBanner,
        getBanners,
        getBannersForUser
    }
}

export default bannerController;
