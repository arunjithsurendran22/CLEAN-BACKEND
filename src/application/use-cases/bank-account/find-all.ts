/**
 * Get all available bankAccounts from repository
 * @param { any } bankAccountRepository 
 * @returns 
 */
const getAllBankAccounts = async (pageNumber: string, pageSize: string, userId: string, bankAccountRepository: any) => {
    return await bankAccountRepository.getBankAccounts(pageNumber, pageSize, userId);
}

export default getAllBankAccounts