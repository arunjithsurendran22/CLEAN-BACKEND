import AddressEntity from '../../../entities/address-entity';

/**
 * Update an address
 * @param {string} id - The ID of the address to update
 * @param {any} updateData - The data to update the address with
 * @param {any} addressRepositoryInt - The repository interface
 * @returns {Promise<AddressEntity>}
 */
const updateAddressUseCase = async (id: string, updateData: any, addressRepositoryInt: any): Promise<AddressEntity> => {
  // Ensure that the `updateData` contains valid fields
  const updatedAddress = await addressRepositoryInt.updateAddress(id, updateData);

  if (!updatedAddress) {
    throw new Error('Failed to update address');
  }

  return updatedAddress;
};

export default updateAddressUseCase;
