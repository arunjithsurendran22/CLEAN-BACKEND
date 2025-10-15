/**
 * Get primary bank account details from repository
 * @param {string}userId 
 * @param {any}bankAccountRepository 
 * @returns 
 */
const getPrimaryBankAccount = async (userId: string, bankAccountRepository: any) => {
    return await bankAccountRepository.getPrimary(userId);
}

export default getPrimaryBankAccount;