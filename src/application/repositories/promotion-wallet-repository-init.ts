import PromotionWalletEntity from "../../entities/promotion-wallet-entity";

const promotionWalletRepositoryInit: any = (repository: any): any => {

    const addToWallet = (walletEntity: PromotionWalletEntity) => {
        return repository.createWallet(walletEntity);
    }

    const getWallet = (userId:string, transactionDate: Date) => {
        return repository.findWallet(userId, transactionDate)
    }

    const getPromotionWalletTransactions = (pageNumber :string, pageSize :string, userId: string) => {
        return repository.findPromotionWalletTransactions(pageNumber, pageSize, userId)
    }

    const getPromotionWalletCredits = (userId: string) => {
        return repository.findPromotionWalletCredits(userId)
    }

    const findAdRevenueAnalytics = (userId:string) => {
        return repository.findAdRevenueAnalytics(userId)

    }

    return {
        addToWallet,
        getWallet,
        getPromotionWalletTransactions,
        findAdRevenueAnalytics,
        getPromotionWalletCredits
    }
}

export default promotionWalletRepositoryInit;