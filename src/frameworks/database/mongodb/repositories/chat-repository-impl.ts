import { Types } from "mongoose";
import { IChats } from "../models/chats/chats-model";
import CHATS from "../models/chats/chats";

const chatRepositoryImpl = () => {

    /**
     * Create New Ticket
     * @param {IChats} chatEntity 
     */
    const createChat = async (chatEntity: IChats) => {
        chatEntity._id = new Types.ObjectId()
        const newTicketAccount = await new CHATS(chatEntity).save();
        return newTicketAccount;
    }


    /**
     * Get all chats with filters
     * @param { string } pageNumber 
     * @param { string } pageSize 
     * @param { string } userId 
     * @returns 
     */

    const findAllChats = async (ticketId: string, pageNumber: string, pageSize: string, fromDate: string, toDate: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        if(ticketId){
            findQuery.ticketId = ticketId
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
                $lte: dateTo
            };
        }

        const count = await CHATS.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const chatHistories = await CHATS.find(
            findQuery,
        ).sort({ createdAt: -1 })
         .skip(skip)
         .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { chatHistories, count, hasNext };
    }

    

    return {
        createChat,
        findAllChats
    }
}

export default chatRepositoryImpl;