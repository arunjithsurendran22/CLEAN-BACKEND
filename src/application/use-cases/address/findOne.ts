import AddressEntity from '../../../entities/address-entity';

/**
 * find one an address by its ID
 * @param {string} addressId - The ID of the address to be deleted
 * @param {any} addressRepositoryInt - The repository interface
 * @returns {Promise<void>}
 */
const getSingleAddressUseCase = async (id: string, repository: any): Promise<AddressEntity | null> => {
  return await repository.getSingleAddressById(id);
};

export default getSingleAddressUseCase;
