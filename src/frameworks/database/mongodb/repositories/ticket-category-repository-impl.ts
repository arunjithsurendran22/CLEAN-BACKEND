import TICKET_CATEGORY from "../models/ticket-category/ticket-category";

const ticketRepositoryImpl = () => {

    /**
     * Get all tickets categories
     * @returns 
     */

    const findAllTicketCategories = async () => {
        let findQuery = {
            documentStatus: true
        }
        const ticketCategories = await TICKET_CATEGORY.find(
            findQuery,
        )
        return { ticketCategories, hasNext: false };
    }

    return {
        findAllTicketCategories
    }
}

export default ticketRepositoryImpl;