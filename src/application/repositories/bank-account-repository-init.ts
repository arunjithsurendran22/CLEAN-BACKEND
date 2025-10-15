import BankAccountEntity  from "../../entities/bank-account-entity";

const bankAccountRepositoryInit: any = (repository: any): any => {

    const addNewBankAccount = (bankAccountEntity: BankAccountEntity) => {
        return repository.createBankAccount(bankAccountEntity);
    }

    const updateBankAccount = (id :string, updateData :any) => {
        return repository.findBankAccountByIdAndUpdate(id, updateData)
    }

    const removeBankAccount = (id :string) => {
        return repository.findBankAccountByIdAndRemove(id)
    }

    const getBankAccounts = (pageNumber :string, pageSize :string, userId: string) => {
        return repository.findAllBankAccounts(pageNumber, pageSize, userId)
    }

    const getBankAccountById = (id: string) => {
        return repository.findBankAccountById(id);
    }

    const getPrimary = (userId: string): Promise<BankAccountEntity | null> => {
        return repository.getPrimaryAccountByUserId(userId);
      };

    return {
        addNewBankAccount,
        updateBankAccount,
        removeBankAccount,
        getBankAccounts,
        getBankAccountById,
        getPrimary
    }
}

export default bankAccountRepositoryInit;