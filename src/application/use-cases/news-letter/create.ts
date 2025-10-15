import NewsLetterEntity from "../../../entities/news-letter-entity";
import ERROR from "../../../frameworks/web-server/http-error";

/**
 * Create new chat
 * @param { any } ticketRepository 
 * @returns { ChatsEntity }
 */

const addToNewsLetter = async (email: string, newsLetterRepository: any): Promise<any> => {

    let newsLetter = await newsLetterRepository.findNewsLetterItem(email);

    if(newsLetter && newsLetter._id){
        throw new ERROR.DocumentExistsError("You have already subscribed to our news letter!");
    }

    let newsLetterEntity: NewsLetterEntity = new NewsLetterEntity(
        null,
        true,
        email,
        new Date()
    )
    //save to db and return result
    return await newsLetterRepository.addNewsLetter(newsLetterEntity);
};

export default addToNewsLetter