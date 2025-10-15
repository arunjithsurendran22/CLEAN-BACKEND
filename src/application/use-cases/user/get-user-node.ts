/**
 * Get User details
 * @param {string}userId 
 * @param {any}userRepository 
 * @returns 
 */
const getUserNodeData = async (userId: string, userRepository: any) => await userRepository.getUserNodeData(userId);
export default getUserNodeData;