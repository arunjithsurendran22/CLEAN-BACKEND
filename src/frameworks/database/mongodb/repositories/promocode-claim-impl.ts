import PromocodeClaimEntity from '../../../../entities/promocode-claim-entity';
import PROMOCODE from '../models/promocode/promocode';
import PROMOCODE_CLAIM from '../models/promocode/promocode-claim';
import { IPromocode } from '../models/promocode/promocode-model';

/**
 * Repository implementation for Promocode Claim
 * @returns {object} - Object containing repository methods
 */
const promocodeClaimRepositoryImpl = () => {
  /**
   * Create a new promocode claim
   * @param {PromocodeClaimEntity} promocodeClaimEntity - The promocode claim entity to be created
   * @returns {Promise<PromocodeClaimEntity>}
   */
  const createPromocodeClaim = async (promocodeClaimEntity: PromocodeClaimEntity): Promise<PromocodeClaimEntity> => {
    const claimedPromocode = new PROMOCODE_CLAIM(promocodeClaimEntity);
    return claimedPromocode.save();
  };

  /**
   * Find promocode by ID
   * @param {string} promocodeId - The ID of the promocode
   * @returns {Promise<IPromocode | null>}
   */
  const findPromocodeById = async (promocodeId: string): Promise<IPromocode | null> => {
    const promocode = await PROMOCODE.findById(promocodeId).exec();

    if (!promocode) {
      console.log('No promocode found with ID:', promocodeId);
      return null;
    }

    return promocode as IPromocode | null;
  };

  /**
   * Update promocode claim count
   * @param {string} promocodeId - The ID of the promocode
   * @returns {Promise<IPromocode | null>}
   */
  const updatePromocodeClaimCount = async (promocodeId: string): Promise<IPromocode | null> => {
    const promocode = await PROMOCODE.findByIdAndUpdate(
      promocodeId,
      { $inc: { claimedCount: 1 } }, // Increment claimedCount by 1
      { new: true } // Return the updated document
    ).exec();

    if (!promocode) {
      console.log('No promocode found with ID:', promocodeId);
      return null;
    }

    return promocode as IPromocode | null;
  };

  /**
   * Check if a user has already claimed a specific promocode
   * @param {string} promocodeId - The ID of the promocode
   * @param {string} userId - The ID of the user
   * @returns {Promise<boolean>}
   */
  const checkPromocodeAlredyClaim = async (promocodeId: string, userId: string): Promise<boolean> => {
    console.log(promocodeId, userId)
    const claimed = await PROMOCODE_CLAIM.findOne({
      promocode: promocodeId,
      claimedUserId: userId,
    }).exec();

    return !!claimed; // Return true if found, otherwise false
  };

  return {
    createPromocodeClaim,
    findPromocodeById,
    updatePromocodeClaimCount,
    checkPromocodeAlredyClaim,
  };
};

export default promocodeClaimRepositoryImpl;
