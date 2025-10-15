import BankAccountEntity from '../../../entities/bank-account-entity';

/**
 * Update an address a primary
 * @param {string} id - The ID of the account to update
 * @param {string} userId
 * @param {any} updateData - The data to update the account with
 * @param {any} bankAccountRepositoryInt - The repository interface
 * @returns {Promise<AddressEntity>}
 */
const updateAccountPrimary = async (id: string, userId :string, bankAccountRepositoryInt: any): Promise<BankAccountEntity> => {
  // Ensure that the `updateData` contains valid fields
  const getPrimary = await bankAccountRepositoryInt.getPrimary(userId);

  let updateData = {
    primary: true
  }
  const updatedAccount = await bankAccountRepositoryInt.updateBankAccount(id, updateData);
  if (!updatedAccount) {
    throw new Error('Failed to update account');
  }

  if(getPrimary && getPrimary._id){
    updateData = {
        primary: false
    }
    await bankAccountRepositoryInt.updateBankAccount(getPrimary._id, updateData);

  }

  return updatedAccount;
};

export default updateAccountPrimary;
