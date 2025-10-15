import RatingEntity from '../../entities/rating-entity';

const ratingRepositoryInt = (repository: any) => {
  /**
   * Add a new rating
   * @param {RatingEntity} ratingEntity - The rating entity to be added
   * @returns {Promise<RatingEntity>}
   */
  const addRating = (ratingEntity: RatingEntity): Promise<RatingEntity> => {
    return repository.addRating(ratingEntity);
  };

  /**
   * Get ratings by productId
   * @param {string} productId - The ID of the product
   * @returns {Promise<RatingEntity[]>}
   */
  const getRatingsByProductId = (productId: string): Promise<RatingEntity[]> => {
    return repository.getRatingsByProductId(productId);
  };

  return {
    addRating,
    getRatingsByProductId,
  };
};

export default ratingRepositoryInt;
