/**
 * Get User details
 * @param {string}userId 
 * @param {any}userRepository 
 * @returns 
 */
const getUserDetails = async (userId: string, userRepository: any) => await userRepository.getOneUser(userId);
export default getUserDetails;