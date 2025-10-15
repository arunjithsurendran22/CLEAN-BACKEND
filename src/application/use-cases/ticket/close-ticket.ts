/**
 * close ticket 
 * @param { any } obj
 * @param { any } ticketRepository 
 */

const statusClose = async (id: string, ticketRepository: any): Promise<any> => {

    //create update object
    const updateData = {
        ticketStatus: 'closed',
        closedOn: new Date(),
        updatedAt: new Date()
    }
    //update data and return result
    return await ticketRepository.updateTicket(id, updateData);
};

export default statusClose