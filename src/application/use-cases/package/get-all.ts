/**
 * Get all available packages from repository
 * @param {any}packageRepository 
 * @returns 
 */
const getAvailablePackages = async (packageRepository: any) => {
    return await packageRepository.getAllPackages();
}

export default getAvailablePackages