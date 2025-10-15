import TicketEntity  from "../../entities/ticket-entity";

const ticketRepositoryInit: any = (repository: any): any => {

    const addTicket = (ticketEntity: TicketEntity) => {
        return repository.createTicket(ticketEntity);
    }

    const updateTicket = (id :string, updateData :any) => {
        return repository.findTicketByIdAndUpdate(id, updateData)
    }

    const removeTicket = (id :string) => {
        return repository.findTicketByIdAndRemove(id)
    }

    const getTickets = (pageNumber :string, pageSize :string, userId: string) => {
        return repository.findAllTickets(pageNumber, pageSize, userId)
    }

    const getTicketsAdmin = (pageNumber: string, pageSize: string, userId: string, searchTag: string, fromDate: string, toDate: string, status: string) => {
        return repository.findAllTicketsAdmin(pageNumber, pageSize, userId, searchTag, fromDate, toDate, status)
    }

    const getTicketById = (id: string) => {
        return repository.findTicketById(id);
    }

    const getTicketByIdAdmin = (id: string) => {
        return repository.findTicketByIdAdmin(id)
    }

    return {
        addTicket,
        updateTicket,
        removeTicket,
        getTickets,
        getTicketById,
        getTicketsAdmin,
        getTicketByIdAdmin
    }
}

export default ticketRepositoryInit;