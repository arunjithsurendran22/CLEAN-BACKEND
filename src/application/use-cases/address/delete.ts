/**
 * Delete an address by its ID
 * @param {string} addressId - The ID of the address to be deleted
 * @param {any} addressRepositoryInt - The repository interface
 * @returns {Promise<void>}
 */

const deleteAddressUseCase = async (addressId: string, addressRepositoryInt: any): Promise<any> => {
  return await addressRepositoryInt.deleteAddress(addressId);
};

export default deleteAddressUseCase;
