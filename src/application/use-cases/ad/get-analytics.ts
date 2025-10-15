
const getAdRevenueAnalytics = async (userId: string, promotionWalletRepository: any) => {
    //get all pending and watched ads
    let analytics = await promotionWalletRepository.findAdRevenueAnalytics(userId);
    //retun result
    return analytics
}

export default getAdRevenueAnalytics