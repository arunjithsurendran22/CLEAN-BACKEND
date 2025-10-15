/**
 * Get all available ticket categories from repository
 * @param { any } ticketCategortyRepository 
 * @returns 
 */
const getAllTicketCategoties = async (ticketCategortyRepository: any) => {
    return await ticketCategortyRepository.getTicketCategories();
}

export default getAllTicketCategoties;