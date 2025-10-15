import ERROR from "../../../../frameworks/web-server/http-error";
import TOKEN from "../models/token/token";

const tokenRepositoryImpl = () => {

    /**
     * Create new token
     * @param { string } token 
     * @param { string } userId 
     * @param { Date } expires 
     * @param { String } type
     * @param { boolean } blacklisted
     * @returns 
     */
    const saveToken = async (token: string, userId: string, expires: Date, type: string, blacklisted: boolean) => {

        const tokenDoc = await TOKEN.create({
            token,
            user: userId,
            expires: expires,
            type,
            blacklisted,
        });
        return tokenDoc;
    };

    /**
     * Find token and remove
     * @param { string } token 
     * @param { string } type 
     */
    const removeToken = async (token: string, type: string) => {
        const refreshTokenDoc = await TOKEN.findOne({ token: token, type: type, blacklisted: false });
        if (!refreshTokenDoc) {
            throw new ERROR.NotFoundError('Token Not found!');
        }
        await TOKEN.deleteOne({ _id: refreshTokenDoc._id });
    };

     /**
     * Find token details
     * @param { string } token 
     * @param { string } type 
     */
     const getToken = async (token: string, type: string) => {
        const refreshTokenDoc = await TOKEN.findOne({ token: token, type: type, blacklisted: false });
        if (!refreshTokenDoc) {
            throw new ERROR.NotFoundError('Token Not found!');
        }
        return refreshTokenDoc;
    };


    return {
        saveToken,
        removeToken,
        getToken
    };
};

export default tokenRepositoryImpl;