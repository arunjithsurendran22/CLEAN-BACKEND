import { Types } from "mongoose";
import NOTIFICATION from "../models/notification/notification";
import { INotification } from "../models/notification/notification-model";

const notificationRepositoryImpl = () => {

    const addNotification = async (notificationEntity: INotification) => {
        notificationEntity._id = new Types.ObjectId()
        const notificationData = await new NOTIFICATION(notificationEntity).save();
        return notificationData;
    }

    /**
     * Get all ads with filters
     * @param { string } pageNumber 
     * @param { string } pageSize 
     * @param { string } searchTag 
     * @param { string } contentType 
     * @returns 
     */

    const findAllNotifications = async (pageNumber: string, pageSize: string, userId: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        //apply userid filter
        if(userId){
            Object.assign(findQuery, {recipient: new Types.ObjectId(userId)})
        }

        const count = await NOTIFICATION.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const notifications = await NOTIFICATION.find(
            findQuery
        )
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { notifications, hasNext };
    }

    return {
        
        findAllNotifications,
        addNotification
    }
}

export default notificationRepositoryImpl;