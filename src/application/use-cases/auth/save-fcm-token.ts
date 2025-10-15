/**
 * save fcm Token to user collection
 * @param { string } fcmToken
 * @param { string } userId
 * @param { any } authRepository 
 * @returns { UserEntity }
 */

const saveFcmToken = async (
    fcmToken: string,
    userId: string,
    authRepository: any): Promise<any> => {
    await authRepository.addFcmToken(fcmToken, userId);
};

export default saveFcmToken;