/**
 * Get all available ads from repository
 * @param {any}promotionalletRepository 
 * @returns 
 */
const getAllPromotionWalletListing = async (pageNumber: string, pageSize: string, userId: string, promotionalletRepository: any) => {
    return await promotionalletRepository.getPromotionWalletTransactions(pageNumber, pageSize, userId);
}

export default getAllPromotionWalletListing;