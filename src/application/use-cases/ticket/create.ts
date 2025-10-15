import TicketEntity  from "../../../entities/ticket-entity";

/**
 * Create new ticket. entity and save to database
 * @param { any } obj
 * @param { any } ticketRepository 
 * @returns { TicketEntity }
 */

const addTicketDetails = async (obj: any, ticketRepository: any): Promise<any> => {

    //create new bank account entity
    const ticketEntity: TicketEntity = new TicketEntity(
        null,
        obj.ticketCategoryId,
        obj.ticketCategory,
        true,
        obj.loginUserId ? obj.loginUserId: obj.adminId ? obj.adminId : null,
        new Date(),
        null,
        null,
        obj.loginUserId ? obj.loginUserId : obj.userId
    )
    //save to db and return result
    return await ticketRepository.addTicket(ticketEntity);
};

export default addTicketDetails