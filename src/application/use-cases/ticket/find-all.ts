/**
 * Get all available tickets from repository
 * @param { any } ticketRepository 
 * @returns 
 */
const getAllTickets = async (pageNumber: string, pageSize: string, userId: string, ticketRepository: any) => {
    return await ticketRepository.getTickets(pageNumber, pageSize, userId);
}

export default getAllTickets;