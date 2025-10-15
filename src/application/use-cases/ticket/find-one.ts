/**
 * Get single ticket details from repository
 * @param {string}ticketId 
 * @param {any}ticketRepository 
 * @returns 
 */
const getTicket = async (ticketId: string, ticketRepository: any) => {
    return await ticketRepository.getTicketById(ticketId);
}

export default getTicket;