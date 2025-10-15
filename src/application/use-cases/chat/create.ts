import { ChatsEntity } from "../../../entities/chat-entity";

/**
 * Create new chat
 * @param { any } ticketRepository 
 * @returns { ChatsEntity }
 */

const saveChat = async (ticketId :string, message: string, senderId: string, senderType: string, receiverId: string, receiverType: string, chatRepository: any): Promise<any> => {

    let chatEntity :ChatsEntity = new ChatsEntity(
        null,
        true,
        ticketId,
        senderId,
        receiverId,
        senderType,
        receiverType,
        message,
        new Date(),
        senderId,
        null,
        new Date(),
        null
    )
    //save to db and return result
    return await chatRepository.addChat(chatEntity);
};

export default saveChat