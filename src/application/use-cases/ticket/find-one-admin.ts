
/**
 * Get single ticket details from repository
 * @param {string}ticketId 
 * @param {any}ticketRepository 
 * @returns 
 */
const getTicketAdmin = async (ticketId: string, ticketRepository: any) => {
    return await ticketRepository.getTicketByIdAdmin(ticketId);
}

export default getTicketAdmin;