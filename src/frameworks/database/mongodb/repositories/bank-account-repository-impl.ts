import { Types } from "mongoose";
import BANK_ACCOUNT from "../models/bank-account/bank-account";
import { IBankAccounts } from '../models/bank-account/bank-account.model';

const bankAccountRepositoryImpl = () => {

    /**
     * Create New Bank Account
     * @param {IBankAccounts} bankAccountEntity 
     */
    const createBankAccount = async (bankAccountEntity: IBankAccounts) => {
        bankAccountEntity._id = new Types.ObjectId()
        const newBankAccount = await new BANK_ACCOUNT(bankAccountEntity).save();
        return newBankAccount;
    }

    /**
     * Update Bank Account Details
     * @param { string } id 
     * @param { any} updateData 
     * @returns 
     */
    const findBankAccountByIdAndUpdate = async (id: string, updateData: any) => {
        return await BANK_ACCOUNT.findByIdAndUpdate(id, updateData, { new: true })
    }

    /**
     * Remove  bank account
     * @param { string } id 
     * @returns 
     */
    const findBankAccountByIdAndRemove = async (id: string) => {
        let updateData = {
            documentStatus: false
        }
        return await BANK_ACCOUNT.findByIdAndUpdate(id, updateData, { new: true })
    }

    /**
     * Get all bank accounts with filters
     * @param { string } pageNumber 
     * @param { string } pageSize 
     * @param { string } userId 
     * @returns 
     */

    const findAllBankAccounts = async (pageNumber: string, pageSize: string, userId: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        if (userId) {
            findQuery.userId = new Types.ObjectId(userId)
        }

        const count = await BANK_ACCOUNT.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const bankAccounts = await BANK_ACCOUNT.find(
            findQuery,
            '_id userId bankName branchName accountHolder bankIFSC accountNumber contactId fundAccountId primary createdAt')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { bankAccounts, hasNext };
    }

    /**
     *Get one account 
     * @param {string} id 
     * @returns 
     */
    const findBankAccountById = async (id: string) => {
        return await BANK_ACCOUNT.findById(id);
    }

    const getPrimaryAccountByUserId = async (userId: string): Promise<IBankAccounts | null> => {
        let bankAccount =  await BANK_ACCOUNT.findOne({ userId: new Types.ObjectId(userId), primary: true }).exec();
        return bankAccount;
    };

    return {
        createBankAccount,
        findBankAccountByIdAndUpdate,
        findBankAccountByIdAndRemove,
        findAllBankAccounts,
        findBankAccountById,
        getPrimaryAccountByUserId
    }
}

export default bankAccountRepositoryImpl;