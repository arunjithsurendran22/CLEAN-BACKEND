import { Types } from 'mongoose';
import PromocodeEntity from '../../../entities/promocode-entity';
import { PromocodeRequest } from '../../../adapters/models/promocode-request';
import ERROR from '../../../frameworks/web-server/http-error';

/**
 * Create a new promocode
 * @param {string} adminId
 * @param {PromocodeRequest} promocodeData - The data for the new promocode
 * @param {any} promocodeRepositoryInt - The promocode repository interface
 *
 * @returns {Promise<PromocodeEntity>}
 */
const createPromocodeUseCase = async (promocodeData: PromocodeRequest, adminId: string, promocodeRepositoryInt: any): Promise<PromocodeEntity> => {
  const existingPromocode =await promocodeRepositoryInt.findPromocode(promocodeData.promocode);
  if(existingPromocode && existingPromocode._id){
    throw new ERROR.DocumentExistsError("Promocode already exists!")
  }
  const promocodeEntity: PromocodeEntity = new PromocodeEntity(
    new Types.ObjectId(),
    true,
    promocodeData.title,
    promocodeData.description,
    promocodeData.promocode,
    promocodeData.tag,
    promocodeData.startDate || null,
    promocodeData.endDate || null,
    promocodeData.capacity,
    promocodeData.claimedCount,
    promocodeData.hasClaimLimit,
    promocodeData.discountPercentage,
    promocodeData.upToAmount,
    promocodeData.bannerImageUrl,
    promocodeData.homePageListing,
    promocodeData.archived,
    promocodeData.createdUser ? new Types.ObjectId(adminId) : null,
    promocodeData.createdAt || new Date(),
    promocodeData.updatedUser ? new Types.ObjectId(adminId) : null,
    promocodeData.updatedAt || null,
  );

  return await promocodeRepositoryInt.createPromocode(promocodeEntity);
};

export default createPromocodeUseCase;
