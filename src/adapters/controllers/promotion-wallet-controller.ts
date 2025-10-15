import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import getAllPromotionWalletListing from "../../application/use-cases/promotion-wallet/get-all";
import PromotionWalletEntity from "../../entities/promotion-wallet-entity";
import ERROR from "../../frameworks/web-server/http-error";
import withdrawFromWallet from "../../application/use-cases/promotion-wallet/withdraw-from-wallet";

const promotionWalletController = (
    promotionWalletReposiotyInit: any,
    promotionalletRepositoryImpl: any,
    walletRepositoryInit: any, 
    walletRepositoryImpl: any,
    userRepositoryInit: any, 
    userRepositoryImpl: any
) => {
    const repository = promotionWalletReposiotyInit(promotionalletRepositoryImpl());
    const walletRepository = walletRepositoryInit(walletRepositoryImpl());
    const userRepository = userRepositoryInit(userRepositoryImpl());



    const getPromotionWalletListing = async (req: Request, res: Response, next: NextFunction) => {
        try {
            let pageNumber: string = "";
            let pageSize: string = "";
            let userId = req.body.loginUserId as string;

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string
            if (req.query.pageSize) pageSize = req.query.pageSize as string;

            const promotionWalletListing = await getAllPromotionWalletListing(pageNumber, pageSize, userId, repository);
            let apiResponse: ApiResponse<{ promotionWalletTransactions: PromotionWalletEntity, hasNext: boolean }> = new ApiResponse<{ promotionWalletTransactions: PromotionWalletEntity, hasNext: boolean}>(promotionWalletListing, 200, "Success!");
            res.json(apiResponse);
        } catch (e) {
            next(e)
        }
    }

    const withdrawFromPromotionWallet = async (req: Request, res: Response, next: NextFunction) => {
        try {
            let userId = req.body.loginUserId as string;
            let amount = req.body.amount;

            if(!userId) throw new ERROR.BadRequestError("User id missing!")
            if(!amount) throw new ERROR.BadRequestError("Amount missing!")

            const withdrawal = await withdrawFromWallet(userId, amount, repository, walletRepository, userRepository);
            let apiResponse: ApiResponse<any> = new ApiResponse<any>(withdrawal, 200, "Success!");
            res.json(apiResponse);
        } catch (e) {
            next(e)
        }
    }

    return {
        getPromotionWalletListing,
        withdrawFromPromotionWallet
    }
}

export default promotionWalletController;