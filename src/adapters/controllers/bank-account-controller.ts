import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import BankAccountEntity from "../../entities/bank-account-entity";
import addBankAccountDetails from "../../application/use-cases/bank-account/create";
import updateBankAccountDetails from "../../application/use-cases/bank-account/update";
import removeBankAccountDetails from "../../application/use-cases/bank-account/delete";
import getBankAccount from "../../application/use-cases/bank-account/find-one";
import getAllBankAccounts from "../../application/use-cases/bank-account/find-all";
import ERROR from "../../frameworks/web-server/http-error";
import updateAccountPrimary from "../../application/use-cases/bank-account/update-primary";

const bankAccountController = (
    bankAccountRepositoryInit: any,
    bankAccountRepositoryImpl: any
) => {

    //initialize repository
    const repository = bankAccountRepositoryInit(bankAccountRepositoryImpl());

    /**
     * Create new bank account controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const addBankAccount = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const obj = req.body;
            const bankAccountDetails = await addBankAccountDetails(obj, repository);
            //send response
            let bankAccountResponse: ApiResponse<{ bankAccountDetails: BankAccountEntity }> = new ApiResponse<{ bankAccountDetails: BankAccountEntity }>({ bankAccountDetails: bankAccountDetails }, 201, "Success!");
            res.json(bankAccountResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Update bank account controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const updateBankAccount = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const obj = req.body;
            const id = req.params.id as string;
            const bankAccountDetails = await updateBankAccountDetails(id, obj, repository);
            //send response
            let bankAccountDataResponse: ApiResponse<{ bankAccountDetails: BankAccountEntity }> = new ApiResponse<{ bankAccountDetails: BankAccountEntity }>({ bankAccountDetails: bankAccountDetails }, 200, "Success!");
            res.json(bankAccountDataResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Remove bank account controller
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const removeBankAccount = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id as string;
            await removeBankAccountDetails(id, repository);
            //send response
            let bankAccountResponse: ApiResponse<{}> = new ApiResponse<{}>({}, 200, "Success!");
            res.json(bankAccountResponse);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Get All bank accounts 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getBankAccounts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let pageNumber: string = "";
            let pageSize: string = "";
            let userId: string = req.body.loginUserId as string;

            if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
            if (req.query.pageSize) pageSize = req.query.pageSize as string;

            let ads = await getAllBankAccounts(pageNumber, pageSize, userId, repository);
            //send response
            let bankAccountResponse: ApiResponse<{ bankAccountDetails: BankAccountEntity[], hasNext: boolean }> = new ApiResponse<{ bankAccountDetails: BankAccountEntity[], hasNext: boolean }>(ads, 200, "Success!");
            res.json(bankAccountResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get bank account details 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getBankAccountDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let bankAccountId: string = req.params.id;

            let ads = await getBankAccount(bankAccountId, repository);
            //send response
            let bankAccountResponse: ApiResponse<{ bankAccountDetails: BankAccountEntity }> = new ApiResponse<{ bankAccountDetails: BankAccountEntity }>(ads, 200, "Success!");
            res.json(bankAccountResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
   * update account as primary
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
    const updateAccountAsPrimary = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = req.params;
            const addressUpdates = req.body;
            const userId = addressUpdates.loginUserId;
            if (!userId) {
                throw new ERROR.AuthenticationError('Unauthorized');
            }
            const updatedAccount = await updateAccountPrimary(id, userId, repository);
            let apiResponse: ApiResponse<{ bankAccount: BankAccountEntity }> = new ApiResponse<{ bankAccount: BankAccountEntity }>(
                { bankAccount: updatedAccount },
                200,
                'Address updated successfully!',
            );
            res.json(apiResponse);
        } catch (error: any) {
            next(error);
        }
    };

    return {
        addBankAccount,
        updateBankAccount,
        removeBankAccount,
        getBankAccounts,
        getBankAccountDetails,
        updateAccountAsPrimary
    }
}

export default bankAccountController;
