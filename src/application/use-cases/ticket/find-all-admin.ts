/**
 * Get all available tickets from repository
 * @param { any } ticketRepository 
 * @returns 
 */
const getAllTicketsAdmin = async (pageNumber: string, pageSize: string, userId: string, searchTag: string, fromDate: string, toDate: string, status: string, ticketRepository: any) => {
    return await ticketRepository.getTicketsAdmin(pageNumber, pageSize, userId, searchTag, fromDate, toDate, status);
}

export default getAllTicketsAdmin;