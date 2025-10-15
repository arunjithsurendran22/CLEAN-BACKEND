/**
 * Remove ticket entity from database
 * @param { string } ticketId
 * @param { any } ticketRepository 
 */
const removeTicketDetails = async (ticketId: string, ticketRepository: any): Promise<any> => {
    return await ticketRepository.removeTicket(ticketId);
};

export default removeTicketDetails;