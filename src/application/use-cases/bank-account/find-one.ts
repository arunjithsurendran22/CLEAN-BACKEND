/**
 * Get single bank account details from repository
 * @param {string}bankAccountId 
 * @param {any}bankAccountRepository 
 * @returns 
 */
const getBankAccount = async (bankAccountId: string, bankAccountRepository: any) => {
    return await bankAccountRepository.getBankAccountById(bankAccountId);
}

export default getBankAccount;