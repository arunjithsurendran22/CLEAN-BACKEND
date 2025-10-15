/**
 * Get single package details purchased by customer from repository
 * @param {string}userId 
 * @param {any}packagePurchaseRepository 
 * @returns 
 */
const getPurchasedPackageDetails = async (userId: string, packagePurchaseRepository: any) => {
    return await packagePurchaseRepository.getPurchasedPackage(userId);
}

export default getPurchasedPackageDetails;