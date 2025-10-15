import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import NewsLetterEntity from "../../entities/news-letter-entity";
import addToNewsLetter from "../../application/use-cases/news-letter/create";

const newsLetterController = (
    newsLetterRepositoryInit: any,
    newsLetterRepositoryImpl: any,
) => {

    //initialize repository
    const repository = newsLetterRepositoryInit(newsLetterRepositoryImpl());
    /**
     * Create new banner controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const createNewsLetter = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const email = req.body.email;
            const newsLetterData = await addToNewsLetter(email, repository);
            //send response
            let newsLetterResponse: ApiResponse<{ newsLetterData: NewsLetterEntity }> = new ApiResponse<{ newsLetterData: NewsLetterEntity }>({ newsLetterData: newsLetterData }, 201, "Success!");
            res.json(newsLetterResponse);
        } catch (e) {
            next(e);
        }
    }

    return {
        createNewsLetter
    }
}

export default newsLetterController