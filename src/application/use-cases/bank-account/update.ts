/**
 * Update bank account entity and save to database
 * @param { any } obj
 * @param { any } bankAccountRepository 
 * @returns { BankAccountEntity }
 */

const updateBankAccountDetails = async (id: string, obj: any, bankAccountRepository: any): Promise<any> => {

    //create update object
    const updateData = {
        bankName: obj.bankName,
        branchName: obj.branchName,
        accountHolder: obj.accountHolder,
        bankIFSC: obj.bankIFSC,
        accountNumber: obj.accountNumber
    }
    //update data and return result
    return await bankAccountRepository.updateBankAccount(id, updateData);
};

export default updateBankAccountDetails