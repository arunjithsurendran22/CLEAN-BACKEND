import AddressEntity from '../../../entities/address-entity';

/**
 * Get all addresses for a specific user
 * @param {string} userId - The ID of the user
 * @param {any} addressRepositoryInt - The repository interface
 * @returns {Promise<AddressEntity[]>}
 */
const getAddressesByUserIdUseCase = async (userId: string, addressRepositoryInt: any): Promise<AddressEntity[]> => {
  const addresses = await addressRepositoryInt.getAddressesByUserId(userId);
  if (!addresses || addresses.length === 0) {
    throw new Error('No addresses found');
  }
  return addresses;
};

export default getAddressesByUserIdUseCase;
