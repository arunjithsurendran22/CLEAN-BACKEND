/**
 * Get all available ads from repository
 * @param {any}walletRepository 
 * @returns 
 */
const getAllWalletListing = async (pageNumber: string, pageSize: string, userId: string, searchTag: string, fromDate:string, toDate: string, walletRepository: any) => {
    return await walletRepository.getWalletTransactions(pageNumber, pageSize, userId, searchTag, fromDate, toDate,);
}

export default getAllWalletListing;