/**
 * Remove bank account entity from database
 * @param { string } id
 * @param { any } bankAccountRepository 
 */
const removeBankAccountDetails = async (id: string, bankAccountRepository: any): Promise<any> => {
    return await bankAccountRepository.removeBankAccount(id);
};

export default removeBankAccountDetails;