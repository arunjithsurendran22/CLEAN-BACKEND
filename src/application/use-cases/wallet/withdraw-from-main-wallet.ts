import WalletEntity from "../../../entities/wallet-entity";
import ERROR from "../../../frameworks/web-server/http-error";

const withdrawFromMainWallet = async (userId: string, amount: number, receipt: string, transactionDate :string,  walletRepository: any, userRepository: any) => {
    if (amount > 0) {

        let findUser = await userRepository.getOneUser(userId);
        if (findUser && findUser._id) {

            if (findUser.walletBalance && findUser.walletBalance >= amount) {

                await insertWallet(userId, amount, receipt, transactionDate, walletRepository);
                await updateUserWalletBalance(userId, amount, userRepository);
                return;
            } else {
                throw new ERROR.BadRequestError("User's wallet balance is low!");
            }

        } else {
            throw new ERROR.NotFoundError("User not found!")
        }

    } else {
        throw new ERROR.BadRequestError("Amount should be greater than zero!")

    }
} 

const insertWallet = async(userId: string, amount: number, receipt :string, transactionDate: string, walletRepository :any) => {

    let walletEntity: WalletEntity = new WalletEntity(
        null,
        true,
        new Date(transactionDate),
        "debit",
        "wallet",
        userId,
        "Withdrawal from  wallet",
        amount,
        receipt || '',
        userId,
        new Date(),
        null,
        null
    )
    return await walletRepository.insertWallet(walletEntity)
}


const updateUserWalletBalance = async (userId: string, amount: number, userRepository: any) => {
    return await userRepository.updateUserWalletBalance(-amount, userId);
}

export default withdrawFromMainWallet;