import WalletEntity from "../../entities/wallet-entity"

const walletRepositoryInit: any = (repository: any): any => {

    const getWalletTransactions = (pageNumber :string, pageSize :string, userId: string, searchTag: string, fromDate: string, toDate: string) => {
        return repository.findAllWalletTransactions(pageNumber, pageSize, userId, searchTag, fromDate, toDate)
    }

    const getWalletTransactionsAdmin = (pageNumber :string, pageSize :string, userId: string, searchTag: string, fromDate: string, toDate: string) => {
        return repository.findAllWalletTransactionsAdmin(pageNumber, pageSize, userId, searchTag, fromDate, toDate)
    }

    const insertWallet = (walletEntity: WalletEntity)=> {
        return repository.insertOne(walletEntity);
    }

    return {
        getWalletTransactions,
        insertWallet,
        getWalletTransactionsAdmin
    }
}

export default walletRepositoryInit;