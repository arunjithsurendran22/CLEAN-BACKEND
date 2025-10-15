/**
 * Get all available ads from repository
 * @param { any } userRepository 
 * @returns 
 */
const getAllUsers = async (
    pageNumber: string, 
    pageSize: string, 
    searchTag: string, 
    packageId :string, 
    getAll: string, 
    fromDate: string, 
    toDate: string, 
    parentId: string,
    userRepository: any
) => {
    return await userRepository.getUsers(pageNumber, pageSize, searchTag, packageId, getAll, fromDate, toDate, parentId);
}

export default getAllUsers;