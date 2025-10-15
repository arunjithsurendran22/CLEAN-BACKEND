import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import getAllNotifications from "../../application/use-cases/notification/get-all";
import NotificationEntity from "../../entities/notification-entity";


const adsController = (
    notificationRepositoryInit: any,
    notificationRepositoryImpl: any

) => {

    //initialize repository
    const repository = notificationRepositoryInit(notificationRepositoryImpl());


    /**
     * Get All Ads for admin 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getNotifications = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let pageNumber: string = "";
            let pageSize: string = "";
            let userId = req.body.loginUserId as string;

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string
            if (req.query.pageSize) pageSize = req.query.pageSize as string

            let notifications = await getAllNotifications(pageNumber, pageSize, userId, repository);
            //send response
            let notificationResponse: ApiResponse<{ notifications: NotificationEntity[], hasNext: boolean }> = new ApiResponse<{ notifications: NotificationEntity[], hasNext: boolean }>(notifications, 200, "Success!");
            res.json(notificationResponse);
        } catch (error) {
            next(error);
        }
    }

    return {
        getNotifications
    }
}

export default adsController;
