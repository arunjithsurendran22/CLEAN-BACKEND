import AddressEntity from '../../../entities/address-entity';

/**
 * createAddressUseCase
 * @param {any} addressData - The data for the address to be created
 * @param {any} addressRepositoryInt - The interface for the address repository
 * @param {string} userId - The ID of the user creating the address
 * @returns {Promise<AddressEntity>}
 */
const createAddressUseCase = async (
  addressData: any,
  addressRepositoryInt: any,
  userId: string,
): Promise<AddressEntity> => {
  let primary = true;
  const getPrimary = await addressRepositoryInt.getPrimary(userId);
  if(getPrimary && getPrimary._id) primary = false;

  const addressEntity: AddressEntity = new AddressEntity(
    null, 
    true, 
    userId,
    addressData.fullName || '',
    addressData.email || '',
    addressData.countryCode || '',
    addressData.phone || '',
    addressData.address || '',
    addressData.city || '',
    addressData.state || '',
    addressData.zipcode || '',
    primary,
    userId, // createdUser
    addressData.createdAt || new Date(), 
    userId,
    null // updatedAt
  );

  return await addressRepositoryInt.addAddress(addressEntity);
};

export default createAddressUseCase;
