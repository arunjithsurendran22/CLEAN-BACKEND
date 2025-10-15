import { Types } from "mongoose";
import BANNER from "../models/banner/banner";
import { IBanner } from '../models/banner/banner-model';

const bannerRepositoryImpl = () => {

    /**
     * Create New Ad
     * @param {IBanner} bannerEntity 
     */
    const createBanner = async (bannerEntity: IBanner) => {
        bannerEntity._id = new Types.ObjectId()
        const newBanner = await new BANNER(bannerEntity).save();
        return newBanner;
    }

    /**
     * Update Banner
     * @param { string } id 
     * @param { any} updateData 
     * @returns 
     */
    const findAdByIdAndUpdate = async (id: string, updateData: any) => {
        return await BANNER.findByIdAndUpdate(id, updateData, { new: true })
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
        return await BANNER.findByIdAndUpdate(id, updateData, { new: true })
    }

    /**
     * Get all banners with filters
     * @param { string } pageNumber 
     * @param { string } pageSize
     * @returns 
     */

    const findAllBanners = async (pageNumber: string, pageSize: string, searchTag: string, fromDate: string, toDate: string, archived: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        // Apply searchTag for text fields
        if (searchTag) {
            const searchOption = {
                $or: [
                    { title: { $regex: searchTag, $options: 'i' } },
                ],
            };
            Object.assign(findQuery, searchOption);
        }

        if (archived && archived == 'true') {
            findQuery.archived = true
        } else if (archived && archived == 'false') {
            findQuery.archived = false
        }

        if (fromDate && toDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.createdAt = {
                $gte: dateFrom,
                $lte: dateTo,
            };

        } else if (fromDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);

            findQuery.createdAt = {
                $gte: dateFrom,
            };

        } else if (toDate) {
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.createdAt = {
                $lte: dateTo,
            };
        }

        if (archived && archived == 'true') {
            findQuery.archived = true
        } else if (archived && archived == 'false') {
            findQuery.archived = false
        }

        const count = await BANNER.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const banners = await BANNER.find(
            findQuery,
            '_id title categoryId subcategoryId productId bannerImageUrl sortNumber createdAt archived description',
        )
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { banners, count, hasNext };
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

        const count = await BANNER.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const banners = await BANNER.find(
            findQuery,
            '_id title categoryId subcategoryId productId bannerImageUrl sortNumber createdAt archived description',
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

export default bannerRepositoryImpl;