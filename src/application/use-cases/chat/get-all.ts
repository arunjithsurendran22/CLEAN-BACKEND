import { ChatsEntity } from "../../../entities/chat-entity";
// import ERROR from "../../../frameworks/web-server/http-error";


/**
* Get all chats
* @param {number} pageNumber
* @param {number} pageSize
* @param {string} searchTag
* @returns {Promise<{ bookingHistories: IBookingHistory[], count: number hasNext: boolean }>}
*/
const getAllChats = async (
    ticketId: string,
    pageNumber: number,
    pageSize: number,
    fromDate: string,
    toDate: string,
    chatRepository: any
): Promise<{ chatHistories: ChatsEntity[]; count: number, hasNext: boolean }> => {
    // try {

        return await chatRepository.getChats(ticketId, pageNumber, pageSize, fromDate, toDate)

    // } catch (error) {
    //     throw new ERROR.HttpError('Failed to fetch all chat histories');
    // }
}

export default getAllChats;