import AddressEntity from '../../entities/address-entity';

const addressRepositoryInt = (repository: any) => {
  /**
   * Add a new address
   * @param {AddressEntity} addressEntity - The address entity to be added
   * @returns {Promise<AddressEntity>}
   */
  const addAddress = (addressEntity: AddressEntity): Promise<AddressEntity> => {
    return repository.addAddress(addressEntity);
  };

  /**
   * Get address by ID
   * @param {string} id - The ID of the address
   * @returns {Promise<AddressEntity>}
   */
  const getAddressById = (id: string): Promise<AddressEntity> => {
    return repository.getAddressById(id);
  };

  /**
   * Update an existing address
   * @param {string} id - The ID of the address to be updated
   * @param {Partial<AddressEntity>} addressUpdates - The updates to be applied
   * @returns {Promise<AddressEntity>}
   */
  const updateAddress = (id: string, addressUpdates: Partial<AddressEntity>): Promise<AddressEntity> => {
    return repository.updateAddress(id, addressUpdates);
  };

  /**
   * Delete an address by ID
   * @param {string} id - The ID of the address to be deleted
   * @returns {Promise<void>}
   */
  const deleteAddress = (id: string): Promise<void> => {
    return repository.deleteAddress(id);
  };

  /**
   * Get all addresses for a specific user
   * @param {string} userId - The ID of the user
   * @returns {Promise<AddressEntity[]>}
   */
  const getAddressesByUserId = (userId: string): Promise<AddressEntity[]> => {
    return repository.getAddressesByUserId(userId);
  };

  /**
   * Get address by ID
   * @param {string} id - The ID of the address
   * @returns {Promise<AddressEntity | null>}
   */
  const getSingleAddressById = (id: string): Promise<AddressEntity | null> => {
    return repository.getSingleAddressById(id);
  };

  const getPrimary = (userId: string): Promise<AddressEntity | null> => {
    return repository.getPrimaryAddressByUserId(userId);
  };

  return {
    addAddress,
    getAddressById,
    updateAddress,
    deleteAddress,
    getAddressesByUserId,
    getSingleAddressById,
    getPrimary
  };
};

export default addressRepositoryInt;
