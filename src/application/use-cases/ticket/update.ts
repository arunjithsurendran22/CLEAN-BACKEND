/**
 * Update ticket entity and save to database
 * @param { any } obj
 * @param { any } ticketRepository 
 * @returns { TicketEntity }
 */

const updateTicketDetails = async (id: string, obj: any, ticketRepository: any): Promise<any> => {

    //create update object
    const updateData = {
        ticketCategoryId: obj.ticketCategoryId,
        ticketCategory: obj.ticketCategory
    }
    //update data and return result
    return await ticketRepository.updateTicket(id, updateData);
};

export default updateTicketDetails