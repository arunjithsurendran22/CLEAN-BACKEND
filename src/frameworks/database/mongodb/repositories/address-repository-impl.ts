import { Types } from 'mongoose';
import AddressEntity from '../../../../entities/address-entity';
import ADDRESS from '../models/address/address';
import { IAddress } from '../models/address/address-model';

/**
 * Repository implementation for Address
 * @returns {object} - Object containing repository methods
 */
const addressRepositoryImpl = () => {
  /**
   * Add a new address
   * @param {AddressEntity} addressEntity - The address entity to be added
   * @returns {Promise<AddressEntity>}
   */
  const addAddress = async (addressEntity: IAddress) => {
    addressEntity._id = new Types.ObjectId()
    const address = new ADDRESS(addressEntity);
    return await address.save();
  };

  /**
   * Get all addresses for a specific user
   * @param {string} userId - The ID of the user
   * @returns {Promise<IAddress[]>}
   */
  const getAddressesByUserId = async (userId: string) => {
    return await ADDRESS.find({ userId }).exec();
  };

  /**
   * Update an existing address
   * @param {string} id - The ID of the address to be updated
   * @param {Partial<AddressEntity>} addressUpdates - The updates to be applied
   * @returns {Promise<IAddress | null>}
   */
  const updateAddress = async (id: string, addressUpdates: Partial<AddressEntity>) => {
    return await ADDRESS.findByIdAndUpdate(id, addressUpdates, { new: true }).exec();
  };

  /**
   * Delete an address by ID
   * @param {string} id - The ID of the address to be deleted
   * @param {string} userId
   * @returns {Promise<void>}
   */
  const deleteAddress = async (id: string) => {
    return await ADDRESS.findByIdAndDelete(id).exec();
  };

  /**
   * Get address by ID
   * @param {string} id - The ID of the address
   * @returns {Promise<IAddress | null>}
   */
  const getSingleAddressById = async (id: string): Promise<IAddress | null> => {
    return await ADDRESS.findById(id).exec();
  };

  const getPrimaryAddressByUserId = async (userId: string): Promise<IAddress | null> => {
    return await ADDRESS.findOne({ userId, primary: true }).exec();
  };


  return {
    addAddress,
    getAddressesByUserId,
    updateAddress,
    deleteAddress,
    getSingleAddressById,
    getPrimaryAddressByUserId
  };
};

export default addressRepositoryImpl;
