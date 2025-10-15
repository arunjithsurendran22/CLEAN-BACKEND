import { Types } from 'mongoose';
import RatingEntity from '../../../entities/rating-entity';

/**
 * create
 * @param {any} ratingData
 * @param {any} ratingRepositoryInt
 * @param {Types.ObjectId} createdUserId - The ID of the user creating the rating
 * @returns {Promise<RatingEntity>}
 */
const createRatingUseCase = async (ratingData: any, ratingRepositoryInt: any, userId: Types.ObjectId): Promise<RatingEntity> => {
  const ratingEntity: RatingEntity = new RatingEntity(
    new Types.ObjectId(), 
    true, // documentStatus
    userId,
    ratingData.productId ? new Types.ObjectId(ratingData.productId) : null,
    ratingData.rating,
    ratingData.review,
    ratingData.images, 
    userId,
    ratingData.createdAt || new Date(),
    userId,
    ratingData.updatedAt || null
  );

  return await ratingRepositoryInt.addRating(ratingEntity);
};

export default createRatingUseCase;
