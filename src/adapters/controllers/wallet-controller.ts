import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import WalletEntity from "../../entities/wallet-entity";
import getAllWalletListing from "../../application/use-cases/wallet/get-all";
import getAllWalletListingForAdmin from "../../application/use-cases/wallet/get-all-admin";
import ERROR from "../../frameworks/web-server/http-error";
import withdrawFromMainWallet from "../../application/use-cases/wallet/withdraw-from-main-wallet";

const walletController = (
    walletReposiotyInit: any,
    walletRepositoryImpl: any,
    userRepositoryInit: any, 
    userRepositoryImpl: any
) => {
    const repository = walletReposiotyInit(walletRepositoryImpl());
    const userRepository = userRepositoryInit(userRepositoryImpl());


    const getWalletListing = async (req: Request, res: Response, next: NextFunction) => {
        try {
            let pageNumber: string = "";
            let pageSize: string = "";
            let userId = req.body.loginUserId as string;

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string
            if (req.query.pageSize) pageSize = req.query.pageSize as string;
            const searchTag = req.query.searchTag ? req.query.searchTag as string : '';
            const fromDate: string = req.query.fromDate ? (req.query.fromDate as string) : '';
            const toDate: string = req.query.toDate ? (req.query.toDate as string) : '';

            const walletListing = await getAllWalletListing(pageNumber, pageSize, userId, searchTag, fromDate, toDate,  repository);
            let apiResponse: ApiResponse<{ walletTransactions: WalletEntity, hasNext: boolean }> = new ApiResponse<{ walletTransactions: WalletEntity, hasNext: boolean}>(walletListing, 200, "Success!");
            res.json(apiResponse);
        } catch (e) {
            next(e)
        }
    }

    const getWalletListingAdmin = async (req: Request, res: Response, next: NextFunction) => {
        try {
            let pageNumber: string = "";
            let pageSize: string = "";
            let userId = req.query.userId as string;
            const searchTag = req.query.searchTag ? req.query.searchTag as string : '';
            const fromDate: string = req.query.fromDate ? (req.query.fromDate as string) : '';
            const toDate: string = req.query.toDate ? (req.query.toDate as string) : '';

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string
            if (req.query.pageSize) pageSize = req.query.pageSize as string;

            const walletListing = await getAllWalletListingForAdmin(pageNumber, pageSize, userId, searchTag, fromDate, toDate,  repository);
            let apiResponse: ApiResponse<{ walletTransactions: WalletEntity, count: number, hasNext: boolean }> = new ApiResponse<{ walletTransactions: WalletEntity, count: number,  hasNext: boolean}>(walletListing, 200, "Success!");
            res.json(apiResponse);
        } catch (e) {
            next(e)
        }
    }

    /**
     * This api is called from admin after the payout has been processed
     * @param req 
     * @param res 
     * @param next 
     */
    const withdrawFromWalletAdmin = async (req: Request, res: Response, next: NextFunction) => {
        try {
            let adminId = req.body.adminId as string;
            let userId = req.body.userId;
            let amount = req.body.amount;
            let receipt = req.body.receipt;
            let transactionDate = req.body.transactionDate

            if(!userId) throw new ERROR.BadRequestError("User id missing!")
            if(!adminId) throw new  ERROR.BadRequestError("login user id missing!")
            if(!amount) throw new ERROR.BadRequestError("Amount missing!")

            const withdrawal = await withdrawFromMainWallet(userId, amount, receipt, transactionDate,  repository, userRepository);
            let apiResponse: ApiResponse<any> = new ApiResponse<any>(withdrawal, 200, "Success!");
            res.json(apiResponse);
        } catch (e) {
            next(e)
        }
    }

    return {
        getWalletListing,
        getWalletListingAdmin,
        withdrawFromWalletAdmin
    }
}

export default walletController;