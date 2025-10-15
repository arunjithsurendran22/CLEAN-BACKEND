import config from "../../../config/config";

/**
 * Remove token
 * @param { string } refreshToken
 */
const removeRefreshToken = async (refreshToken: string, tokenRepository: any) => {
    await tokenRepository.findTokenAndRemove(refreshToken, config.tokenTypes.REFRESH);
};

export default removeRefreshToken;