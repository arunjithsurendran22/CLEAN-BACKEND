/**
 * Update User details
 * @param {string}userId 
 * @param {string}name 
 * @param {string}email 
 * @param {string}aadhaar 
 * @param {string} PAN
 * @param {any}userRepository 
 * @returns 
 */
const updateUserDetails = async (userId: string, name: string, email: string, aadhaar :string, PAN: string, userRepository: any) =>{ 
    return await userRepository.updateUser(userId, {name, email, aadhaar, PAN});
}
export default updateUserDetails;