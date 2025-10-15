import ERROR from "../../../frameworks/web-server/http-error";
import config from "../../../config/config";

/**
 * Get token details
 * @param {string} refreshToken 
 * @param {any} tokenRepository 
 * @returns 
 */
const getToken = async (refreshToken: string, tokenRepository: any) => {
  //find token details
  const tokenData = await tokenRepository.findToken(refreshToken, config.tokenTypes.REFRESH);

  if (tokenData && tokenData._id) {
    return tokenData;
  } else {
    throw new ERROR.NotFoundError("Token not found!")
  }
};

export default getToken;