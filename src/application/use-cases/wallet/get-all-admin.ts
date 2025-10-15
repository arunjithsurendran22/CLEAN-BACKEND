const getAllWalletListingForAdmin = async (pageNumber: string, pageSize: string, userId: string, searchTag: string, fromDate:string, toDate: string, walletRepository: any) => {
    return await walletRepository.getWalletTransactionsAdmin(pageNumber, pageSize, userId, searchTag, fromDate, toDate,);
}

export default getAllWalletListingForAdmin