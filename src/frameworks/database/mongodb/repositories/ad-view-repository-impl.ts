import { Types } from "mongoose";
import AD_VIEWS from "../models/ad-view/ad-view";
import { IAdView } from '../models/ad-view/ad-view-model';

const adsViewRepositoryImpl = () => {

    /**
     * Create New Ad. view
     * @param { IAdView } adviewEntity 
     */
    const createView = async (adviewEntity: IAdView) => {
        adviewEntity._id = new Types.ObjectId()
        const newAdView = await new AD_VIEWS(adviewEntity).save();
        return newAdView;
    }

    /**
     * Find Ad. view
     */
    const findView = async (userId: string, adId: string, dateViewed: Date) => {

        const findQuery = {
            userId :new Types.ObjectId(userId),
            adId: new Types.ObjectId(adId),
            dateViewed: dateViewed,
            documentStatus: true
        }
        return await AD_VIEWS.findOne(findQuery);
    }

    /**
     * Find Ad. view cout
     */
    const findViewCount = async (userId: string, dateViewed: Date) => {

        const findQuery = {
            userId :new Types.ObjectId(userId),
            dateViewed: dateViewed,
            documentStatus: true
        }
        return await AD_VIEWS.countDocuments(findQuery);
    }

    return {
        createView,
        findView,
        findViewCount
    }
}

export default adsViewRepositoryImpl