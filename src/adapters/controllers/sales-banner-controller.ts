import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import SalsesBannerEntity from "../../entities/salses-banner-entity";
import createNewBanner from "../../application/use-cases/sales-banner/create";
import updateBannerData from "../../application/use-cases/sales-banner/update";
import removeBannerData from "../../application/use-cases/sales-banner/delete";
import getAllBanners from "../../application/use-cases/sales-banner/get-all";
import getAllBannersForUser from "../../application/use-cases/sales-banner/get-all-for-user";


const salesBannerController = (
    salesBannerRepositoryInit: any,
    salesBannerRepositoryImpl: any,
) => {

    //initialize repository
    const repository = salesBannerRepositoryInit(salesBannerRepositoryImpl());
    /**
     * Create new deals banner controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const createBanner = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const obj = req.body;
            const bannerData = await createNewBanner(obj, repository);
            //send response
            let bannerDataResponse: ApiResponse<{ bannerData: SalsesBannerEntity }> = new ApiResponse<{ bannerData: SalsesBannerEntity }>({ bannerData: bannerData }, 201, "Success!");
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
            let bannerDataResponse: ApiResponse<{ bannerData: SalsesBannerEntity }> = new ApiResponse<{ bannerData: SalsesBannerEntity }>({ bannerData: bannerData }, 200, "Success!");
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
            let pageNumber: string = "";
            let pageSize: string = "";

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string
            if (req.query.pageSize) pageSize = req.query.pageSize as string

            let banners = await getAllBanners(pageNumber, pageSize, repository);
            //send response
            let adsResponse: ApiResponse<{ banners: SalsesBannerEntity[], hasNext: boolean }> = new ApiResponse<{ banners: SalsesBannerEntity[], hasNext: boolean }>(banners, 200, "Success!");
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
            let adsResponse: ApiResponse<{ banners: SalsesBannerEntity[], hasNext: boolean }> = new ApiResponse<{ banners: SalsesBannerEntity[], hasNext: boolean }>(banners, 200, "Success!");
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

export default salesBannerController;
