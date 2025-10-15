import { Types } from "mongoose";
import { INewsLetter } from "../models/news-letter/news-letter-model";
import NEWS_LETTER from "../models/news-letter/news-letter";

const newsLetterRepositoryImpl = () => {

    /**
     * Create New Newsletter
     * @param {INewsLetter} newsLetterEntity
     */
    const addNewsLetterItem = async (newsLetterEntity: INewsLetter) => {
        newsLetterEntity._id = new Types.ObjectId()
        const newsLetter = await new NEWS_LETTER(newsLetterEntity).save();
        return newsLetter;
    }

    /**
    * Find newsletter
    */
   const findOneItem = async (email: string) => {
       const findQuery = {
           email: email,
           documentStatus: true
       }
       return await NEWS_LETTER.findOne(findQuery);
   }

    return {
        addNewsLetterItem,
        findOneItem
    }

}

export default newsLetterRepositoryImpl;