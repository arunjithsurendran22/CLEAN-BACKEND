/**
 * Update User Profile Image
 * @param {string}userId 
 * @param {string}profileImageUrl 
 * @param {any}userRepository 
 * @returns 
 */
const updateUserImage = async (userId: string, profileImageUrl: string, userRepository: any) =>{ 
    return await userRepository.updateUser(userId, {profileImageUrl});
}
export default updateUserImage;