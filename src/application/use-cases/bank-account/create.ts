import BankAccountEntity  from "../../../entities/bank-account-entity";

/**
 * Create new bankAccount. entity and save to database
 * @param { any } obj
 * @param { any } bankAccountRepository 
 * @returns { BankAccountEntity }
 */

const addBankAccountDetails = async (obj: any, bankAccountRepository: any): Promise<any> => {

    let primary = true;
    const getPrimary = await bankAccountRepository.getPrimary(obj.loginUserId);
    if(getPrimary && getPrimary._id) primary = false;

    //create new bank account entity
    const bankAccountEntity: BankAccountEntity = new BankAccountEntity(
        null,
        true,
        obj.loginUserId,
        obj.bankName,
        obj.branchName,
        obj.accountHolder,
        obj.bankIFSC,
        obj.accountNumber,
        null,
        null,
        primary,
        obj.loginUserId,
        new Date(),
        null,
        null
    )
    //save to db and return result
    return await bankAccountRepository.addNewBankAccount(bankAccountEntity);
};

export default addBankAccountDetails