const ticketCategoryRepositoryInit: any = (repository: any): any => {
    
    const getTicketCategories = () => {
        return repository.findAllTicketCategories()
    }

    return {
        getTicketCategories
    }
}

export default ticketCategoryRepositoryInit