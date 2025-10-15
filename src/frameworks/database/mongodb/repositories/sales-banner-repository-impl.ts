import { Types } from "mongoose";
import SALES_BANNERS from "../models/sales-banner/sales-banner";
import { ISalesBanner } from '../models/sales-banner/sales-banner-model';


const salesBannerRepositoryImpl = () => {

    /**
     * Create New Banner
     * @param {ISalesBanner} bannerEntity 
     */
    const createBanner = async (bannerEntity: ISalesBanner) => {
        bannerEntity._id = new Types.ObjectId()
        const newBanner = await new SALES_BANNERS(bannerEntity).save();
        return newBanner;
    }

    /**
     * Update Banner
     * @param { string } id 
     * @param { any} updateData 
     * @returns 
     */
    const findAdByIdAndUpdate = async (id: string, updateData: any) => {
        return await SALES_BANNERS.findByIdAndUpdate(id, updateData, { new: true })
    }

    /**
     * Remove banner by using banner id
     * @param { string } id 
     * @returns 
     */
    const findAdByIdAndRemove = async (id: string) => {
        let updateData = {
            documentStatus: false
        }
        return await SALES_BANNERS.findByIdAndUpdate(id, updateData, { new: true })
    }

    /**
     * Get all banners with filters
     * @param { string } pageNumber 
     * @param { string } pageSize
     * @returns 
     */

    const findAllBanners = async (pageNumber: string, pageSize: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        const count = await SALES_BANNERS.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const banners = await SALES_BANNERS.find(
            findQuery,
            '_id tag title startDate endDate showCountDown startingPrice maxDiscountPercentage categoryId subcategoryId productId backgroundImageUrl sortNumber createdAt',
        )
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { banners, hasNext };
    }

    /**
     * Get all banners for users filters
     * @param { string } pageNumber 
     * @param { string } pageSize
     * @returns 
     */

    const findAllBannersForUser = async (pageNumber: string, pageSize: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        const count = await SALES_BANNERS.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const banners = await SALES_BANNERS.find(
            findQuery,
            '_id tag title startDate endDate showCountDown startingPrice maxDiscountPercentage categoryId subcategoryId productId backgroundImageUrl sortNumber createdAt',
        )
            .sort({ sortNumber: 1 })
            .skip(skip)
            .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { banners, hasNext };
    }

    return {
        createBanner,
        findAdByIdAndUpdate,
        findAdByIdAndRemove,
        findAllBanners,
        findAllBannersForUser
    }
}

export default salesBannerRepositoryImpl;