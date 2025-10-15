import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import TicketEntity from "../../entities/ticket-entity";
import addTicketDetails from "../../application/use-cases/ticket/create";
import updateTicketDetails from "../../application/use-cases/ticket/update";
import removeTicketDetails from "../../application/use-cases/ticket/delete";
import getAllTickets from "../../application/use-cases/ticket/find-all";
import getTicket from "../../application/use-cases/ticket/find-one";
import statusClose from "../../application/use-cases/ticket/close-ticket";
import TicketCategoryEntity from "../../entities/ticket-category-entity";
import getAllTicketCategoties from "../../application/use-cases/ticket-category/find-all";
import ERROR from "../../frameworks/web-server/http-error";
import { IChats } from "../../frameworks/database/mongodb/models/chats/chats-model";
import saveChat from "../../application/use-cases/chat/create";
import getAllChats from "../../application/use-cases/chat/get-all";
import getAllTicketsAdmin from "../../application/use-cases/ticket/find-all-admin";
import getTicketAdmin from "../../application/use-cases/ticket/find-one-admin";

const ticketController = (
    ticketRepositoryInit: any,
    ticketRepositoryImpl: any,
    ticketCategoryRepositoryInit: any,
    ticketCategoryRepositoryImpl: any,
    chatRepositoryInit: any,
    chatRepositoryImpl :any
) => {

    //initialize repository
    const repository = ticketRepositoryInit(ticketRepositoryImpl());
    const ticketCategoryRepository = ticketCategoryRepositoryInit(ticketCategoryRepositoryImpl())
    const chatRepository = chatRepositoryInit(chatRepositoryImpl())

    /**
     * Get All ticket categories 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getTicketCategories = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let ticketCategories = await getAllTicketCategoties(ticketCategoryRepository);
            //send response
            let ticketCategoryResponse: ApiResponse<{ ticketCategories: TicketCategoryEntity[], hasNext: boolean }> = new ApiResponse<{ ticketCategories: TicketCategoryEntity[], hasNext: boolean }>(ticketCategories, 200, "Success!");
            res.json(ticketCategoryResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Create new ticket controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const addTicket = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const obj = req.body;
            const ticketDetails = await addTicketDetails(obj, repository);
            //send response
            let ticketResponse: ApiResponse<{ ticketDetails: TicketEntity }> = new ApiResponse<{ ticketDetails: TicketEntity }>({ ticketDetails: ticketDetails }, 201, "Success!");
            res.json(ticketResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Update ticket controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const updateTicket = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const obj = req.body;
            const id = req.params.id as string;
            const ticketDetails = await updateTicketDetails(id, obj, repository);
            //send response
            let ticketDataResponse: ApiResponse<{ ticketDetails: TicketEntity }> = new ApiResponse<{ ticketDetails: TicketEntity }>({ ticketDetails: ticketDetails }, 200, "Success!");
            res.json(ticketDataResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Remove ticket controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const removeTicket = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id as string;
            await removeTicketDetails(id, repository);
            //send response
            let ticketResponse: ApiResponse<{}> = new ApiResponse<{}>({}, 200, "Success!");
            res.json(ticketResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Get All tickets 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getTickets = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let pageNumber: string = "";
            let pageSize: string = "";
            let userId: string = req.body.loginUserId as string;

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
            if (req.query.pageSize) pageSize = req.query.pageSize as string;

            let tickets = await getAllTickets(pageNumber, pageSize, userId, repository);
            //send response
            let ticketResponse: ApiResponse<{ tickets: TicketEntity[], hasNext: boolean }> = new ApiResponse<{ tickets: TicketEntity[], hasNext: boolean }>(tickets, 200, "Success!");
            res.json(ticketResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get All tickets admin
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getTicketsAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let pageNumber: string = "";
            let pageSize: string = "";

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
            if (req.query.pageSize) pageSize = req.query.pageSize as string;
            const userId = req.query.userId ? req.query.userId as string : '';
            const searchTag = req.query.searchTag ? req.query.searchTag as string : '';
            const fromDate: string = req.query.fromDate ? (req.query.fromDate as string) : '';
            const toDate: string = req.query.toDate ? (req.query.toDate as string) : '';
            const status: string = req.query.status ? req.query.status as string : '';

            let tickets = await getAllTicketsAdmin(pageNumber, pageSize, userId, searchTag, fromDate, toDate, status, repository);
            //send response
            let ticketResponse: ApiResponse<{ tickets: TicketEntity[], count: number,  hasNext: boolean }> = new ApiResponse<{ tickets: TicketEntity[], count: number,  hasNext: boolean }>(tickets, 200, "Success!");
            res.json(ticketResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get bank account details 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getTicketDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let ticketId: string = req.params.id;
            let ticketDetails = await getTicket(ticketId, repository);
            //send response
            let ticketResponse: ApiResponse<{ ticketDetails: TicketEntity }> = new ApiResponse<{ ticketDetails: TicketEntity }>({ ticketDetails: ticketDetails }, 200, "Success!");
            res.json(ticketResponse);
        } catch (error) {
            next(error);
        }
    }

     /**
     * Get bank account details 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
     const getTicketDetailsAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let ticketId: string = req.params.id;
            let ticketDetails = await getTicketAdmin(ticketId, repository);
            //send response
            let ticketResponse: ApiResponse<{ ticketDetails: TicketEntity }> = new ApiResponse<{ ticketDetails: TicketEntity }>({ ticketDetails: ticketDetails }, 200, "Success!");
            res.json(ticketResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Update ticket status controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const closeTicket = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id as string;
            const ticketDetails = await statusClose(id, repository);
            //send response
            let ticketDataResponse: ApiResponse<{ ticketDetails: TicketEntity }> = new ApiResponse<{ ticketDetails: TicketEntity }>({ ticketDetails: ticketDetails }, 200, "Success!");
            res.json(ticketDataResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
 * Get chats by ticket ID
 * @param {Request} req
 * @param {Response} res
 * @param {NextFunction} next
 */
const getChats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {

        const ticketId: string = req.params.ticketId;
        if (!ticketId) {
            throw new ERROR.BadRequestError("Ticket Id required!")
        }

        const pageNumber: number = req.query.pageNumber ? parseInt(req.query.pageNumber as string) : 1;
        const pageSize: number = req.query.pageSize ? parseInt(req.query.pageSize as string) : 12;
        const fromDate: string = req.query.fromDate ? req.query.fromDate as string : '';
        const toDate: string = req.query.toDate ? req.query.toDate as string : '';

        const { chatHistories, count, hasNext } = await getAllChats(ticketId, pageNumber, pageSize, fromDate, toDate, chatRepository);

        const apiResponse: ApiResponse<{ chatHistories: any; count :number, hasNext: boolean }> = new ApiResponse<{
            chatHistories: any;
            count: number,
            hasNext: boolean;
        }>({ chatHistories, count,  hasNext }, 200, "Success");
        res.json(apiResponse);
    } catch (error) {
        next(error);
    }
};

/**
* Create chat
* @param {Request} req
* @param {Response} res
* @param {NextFunction} next
*/
const createChat = async (req: Request, res: Response, next: NextFunction)=> {
    try {
        const { ticketId, message, adminId } = req.body;
        const senderId = adminId, senderType = 'admin', receiverType='customer';
        const ticketData = await getTicket(ticketId, repository);
        if (ticketData) {
            //console.log(ticketData)
            const receiverId = ticketData.userId;
            const messageData = await saveChat(ticketData.ticketId, message, senderId, senderType, receiverId, receiverType, chatRepository);

            const apiResponse: ApiResponse<{ messageData: IChats}> = new ApiResponse<{ messageData: IChats }>(messageData, 200, "Success!");
            apiResponse.message = 'Success!';
            apiResponse.data = { messageData };
            apiResponse.statusCode = 201;
            res.json(apiResponse);

        }else{
            throw new ERROR.NotFoundError("Ticket details not found!")
        }

    } catch (error) {
        next(error);
    }
};

/**
* Create chat
* @param {Request} req
* @param {Response} res
* @param {NextFunction} next
*/
const createChatUser = async (req: Request, res: Response, next: NextFunction)=> {
    try {
        const { ticketId, message, loginUserId } = req.body;
        const senderId = loginUserId, senderType = 'customer', receiverType='admin';
        const ticketData = await getTicket(ticketId, repository);
        if (ticketData) {
            //console.log(ticketData)
            const receiverId = ticketData.userId;
            const messageData = await saveChat(ticketData.ticketId, message, senderId, senderType, receiverId, receiverType, chatRepository);

            const apiResponse: ApiResponse<{ messageData: IChats}> = new ApiResponse<{ messageData: IChats }>(messageData, 200, "Success!");
            apiResponse.message = 'Success!';
            apiResponse.data = { messageData };
            apiResponse.statusCode = 201;
            res.json(apiResponse);

        }else{
            throw new ERROR.NotFoundError("Ticket details not found!")
        }

    } catch (error) {
        next(error);
    }
};

    return {
        addTicket,
        updateTicket,
        removeTicket,
        getTickets,
        getTicketsAdmin,
        getTicketDetails,
        closeTicket,
        getTicketCategories,
        getChats,
        createChat,
        createChatUser,
        getTicketDetailsAdmin
    }
}

export default ticketController;
