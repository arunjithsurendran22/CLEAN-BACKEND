import RatingEntity from '../../../../entities/rating-entity';
import RATING from '../models/rating/rating';

/**
 * Repository implementation for Rating
 * @returns {object} - Object containing repository methods
 */
const ratingRepositoryImpl = () => {
  /**
   * Add a new rating
   * @param {RatingEntity} ratingEntity - The rating entity to be added
   * @returns {Promise<RatingEntity>}
   */
  const addRating = async (ratingEntity: RatingEntity) => {
    const rating = new RATING(ratingEntity);
    return rating.save();
  };

  /**
   * Get ratings by productId
   * @param {string} productId - The ID of the product
   * @returns {Promise<RatingEntity[]>}
   */
  const getRatingsByProductId = async (productId: string) => {
    return RATING.findOne({ productId }).exec();
  };

  return {
    addRating,
    getRatingsByProductId,
  };
};

export default ratingRepositoryImpl;
