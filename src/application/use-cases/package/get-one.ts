/**
 * Get single package details from repository
 * @param {string}packageId 
 * @param {any}packageRepository 
 * @returns 
 */
const getPackageDetails = async (packageId: string, packageRepository: any) => {
    return await packageRepository.getPackage(packageId);
}

export default getPackageDetails;