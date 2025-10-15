import { ChatsEntity } from "../../entities/chat-entity";

const chatRepositoryInit: any = (repository: any): any => {

    const addChat = (chatEntity: ChatsEntity) => {
        return repository.createChat(chatEntity);
    }

    const getChats = (ticketId: string, pageNumber :string, pageSize :string, fromDate: string,
        toDate: string) => {
        return repository.findAllChats(ticketId, pageNumber, pageSize, fromDate, toDate)
    }

    return {
        addChat,
        getChats
    }
}

export default chatRepositoryInit