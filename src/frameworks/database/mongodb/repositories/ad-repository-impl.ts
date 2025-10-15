import { Types } from "mongoose";
import ADS from "../models/ads/ads";
import { IAds } from '../models/ads/ads-model';

const adRepositoryImpl = () => {

    /**
     * Create New Ad
     * @param {IAds} adsEntity 
     */
    const createAd = async (adsEntity: IAds) => {
        adsEntity._id = new Types.ObjectId()
        const newAd = await new ADS(adsEntity).save();
        return newAd;
    }

    /**
     * Update Ad
     * @param { string } id 
     * @param { any} updateData 
     * @returns 
     */
    const findAdByIdAndUpdate = async (id: string, updateData: any) => {
        return await ADS.findByIdAndUpdate(id, updateData, { new: true })
    }

    /**
     * Remove ad. by using ad id
     * @param { string } id 
     * @returns 
     */
    const findAdByIdAndRemove = async (id: string) => {
        let updateData = {
            documentStatus: false
        }
        return await ADS.findByIdAndUpdate(id, updateData, { new: true })
    }

    /**
     * Get all ads with filters
     * @param { string } pageNumber 
     * @param { string } pageSize 
     * @param { string } searchTag 
     * @param { string } contentType 
     * @returns 
     */

    const findAllAds = async (pageNumber: string, pageSize: string, searchTag: string, contentType: string, fromDate: string, toDate: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        //apply searchTag
        if (searchTag) {
            const searchOption = {
                $or: [
                    { 'name': { $regex: searchTag, $options: 'i' } }
                ],
            };
            Object.assign(findQuery, searchOption);
        }

        if (fromDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);

            findQuery.createdAt = {
                $gte: dateFrom,
            };
        }

        if (toDate) {
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.createdAt = {
                $lte: dateTo,
            };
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
        }

        const contentTypeValues = ['image', 'video'];
        if (contentType && contentTypeValues.includes(contentType)) findQuery.contentType = contentType;

        const count = await ADS.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const ads = await ADS.find(
            findQuery,
            '_id name contentType url duration createdAt archived',
        )
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { ads, count,  hasNext };
    }

    const findAllPendingAndWatchedAds = async (userId: string) => {

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        //let today = new Date();
        //let dateWatched = new Date(`${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate}`);
        let dateString = new Date().toISOString().split('T')[0];
        console.log(dateString, "date string");
        let dateWatched = new Date(dateString);

        const lookUpWatched = {
            $lookup: {
                from: 'cln_adviews',
                let: {
                    userId: userId,
                    adId: "$_id",
                    dateViewed: dateWatched
                },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $and: [
                                    {
                                        $eq: [
                                            "$userId",
                                            { $toObjectId: "$$userId" }
                                        ]
                                    }
                                    ,
                                    {
                                        $eq: [
                                            "$adId",
                                            { $toObjectId: "$$adId" }
                                        ]
                                    },
                                    {
                                        $eq: [
                                            "$dateViewed", "$$dateViewed"
                                        ]
                                    }
                                ]
                            }
                        }
                    }
                ],
                as: 'watched'
            }
        }

        let addField = {
            $addFields: {
                isViewed: { $cond: { if: { $gt: [{ $size: "$watched" }, 0] }, then: true, else: false } }
            }
        }

        let projectData = {
            $project: {
                _id: 1,
                name: 1,
                contentType: 1,
                url: 1,
                duration: 1,
                createdAt: 1,
                isViewed: 1
            }
        }

        let adData = await ADS.aggregate([
            {
                $match: findQuery
            },
            lookUpWatched,
            addField,
            projectData
        ])

        return adData;
    },

    findCount = async () => {
        const findQuery = {
            documentStatus: true
        }
        return await ADS.countDocuments(findQuery);
    }

    return {
        createAd,
        findAdByIdAndUpdate,
        findAdByIdAndRemove,
        findAllAds,
        findAllPendingAndWatchedAds,
        findCount
    }
}

export default adRepositoryImpl;