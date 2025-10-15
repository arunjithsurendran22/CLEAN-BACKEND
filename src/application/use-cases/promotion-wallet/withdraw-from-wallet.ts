import PromotionWalletEntity from "../../../entities/promotion-wallet-entity";
import WalletEntity from "../../../entities/wallet-entity";
import ERROR from "../../../frameworks/web-server/http-error";

const withdrawFromWallet = async (userId: string, amount: number, promotionWalletRepository: any, walletRepository: any, userRepository: any) => {
    if (amount > 0) {

        let findUser = await userRepository.getOneUser(userId);
        if (findUser && findUser._id) {

            if (findUser.promotionWalletBalance && findUser.promotionWalletBalance >= amount) {

                await insertWallet(userId, amount, walletRepository);
                await insertPromotionWallet(userId, amount, promotionWalletRepository);
                await updateUserWalletBalance(userId, amount, userRepository);
                return;
            } else {
                throw new ERROR.BadRequestError("Your promotion wallet balance is low!");
            }

        } else {
            throw new ERROR.NotFoundError("User not found!")
        }

    } else {
        throw new ERROR.BadRequestError("Amount should be greater than zero!")

    }
} 

const insertWallet = async(userId: string, amount: number, walletRepository :any) => {

    let walletEntity: WalletEntity = new WalletEntity(
        null,
        true,
        new Date(),
        "credit",
        "promotion wallet",
        userId,
        "credited from promotion wallet",
        amount,
        "receipt",
        userId,
        new Date(),
        null,
        null
    )
    return await walletRepository.insertWallet(walletEntity)
}

const insertPromotionWallet = async(userId: string, amount: number, promotionWalletRepository :any) => {

    let promotionWalletEntity: PromotionWalletEntity = new PromotionWalletEntity(
        null,
        true,
        new Date(),
        "debit",
        userId,
        "withdrawal from promotion wallet",
        amount,
        {},
        "receipt",
        userId,
        new Date(),
        null,
        null
    )
    return await promotionWalletRepository.addToWallet(promotionWalletEntity)
}

const updateUserWalletBalance = async (userId: string, amount: number, userRepository: any) => {
    return await userRepository.updateUserWalletAndPromotionWalletBalances(amount, userId);
}

export default withdrawFromWallet;