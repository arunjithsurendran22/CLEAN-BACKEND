import moment, { Moment } from "moment";
import config from "../../../config/config";
import * as jwt from 'jsonwebtoken';

/**
 * generate access and refresh tokens
 * @param { string } userId 
 * @param { any } tokenRepository 
 * @returns 
 */
const generateAuthTokens = async (userId: string, tokenRepository: any): Promise<object> => {
    const accessTokenExpires = moment().add(config.jwt.accessExpirationMinutes, 'minutes');
    const accessToken = generateToken(userId, accessTokenExpires, config.tokenTypes.ACCESS);

    const refreshTokenExpires = moment().add(config.jwt.refreshExpirationDays, 'days');
    const refreshToken = generateToken(userId, refreshTokenExpires, config.tokenTypes.REFRESH);
    await saveToken(refreshToken, userId, refreshTokenExpires, config.tokenTypes.REFRESH, tokenRepository);

    return {
        access: {
            token: accessToken,
            expires: accessTokenExpires.toDate(),
        },
        refresh: {
            token: refreshToken,
            expires: refreshTokenExpires.toDate(),
        }
    };
};

/**
* Generate token
* @param {ObjectId} userId
* @param {Moment} expires
* @param {string} type
* @returns {string}
*/
const generateToken = (userId: string, expires: Moment, type: string): string => {
    const payload = {
        sub: userId,
        iat: moment().unix(),
        exp: expires.unix(),
        type,
    };
    return jwt.sign(payload, config.jwt.secret as string);
};

/**
 * Save token
 * @param { string } token
 * @param { ObjectId } userId
 * @param { Moment } expires
 * @param { string } type
 * @param { boolean } [ blacklisted ]
 * @returns {Promise<void>}
 */
const saveToken = async (token: string, userId: string, expires: Moment, type: string, tokenRepository: any, blacklisted: boolean = false): Promise<void> => {
    await tokenRepository.createToken(token, userId, expires.toDate(), type, blacklisted);
};

export default generateAuthTokens;