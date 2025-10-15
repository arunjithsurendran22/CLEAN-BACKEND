import RatingEntity from "../../../entities/rating-entity";

/**
 * Get ratings for a product by productId
 * @param {string} productId - The ID of the product
 * @param {any} ratingRepositoryInt - The repository interface
 * @returns {Promise<RatingEntity[]>}
 */
const getProductRatingsUseCase = async (productId: string, ratingRepositoryInt: any): Promise<RatingEntity[]> => {
  return await ratingRepositoryInt.getRatingsByProductId(productId);
};

export default getProductRatingsUseCase;
