import AddressEntity from '../../../entities/address-entity';

/**
 * Update an address a primary
 * @param {string} id - The ID of the address to update
 * @param {string} userId
 * @param {any} updateData - The data to update the address with
 * @param {any} addressRepositoryInt - The repository interface
 * @returns {Promise<AddressEntity>}
 */
const updateAddressPrimary = async (id: string, userId :string, addressRepositoryInt: any): Promise<AddressEntity> => {
  // Ensure that the `updateData` contains valid fields
  const getPrimary = await addressRepositoryInt.getPrimary(userId);

  let updateData = {
    primary: true
  }
  const updatedAddress = await addressRepositoryInt.updateAddress(id, updateData);
  if (!updatedAddress) {
    throw new Error('Failed to update address');
  }

  if(getPrimary && getPrimary._id){
    updateData = {
        primary: false
    }
    await addressRepositoryInt.updateAddress(getPrimary._id, updateData);

  }

  return updatedAddress;
};

export default updateAddressPrimary;
