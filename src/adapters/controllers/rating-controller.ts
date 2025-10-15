import { Request, Response, NextFunction } from 'express';
import createRatingUseCase from '../../application/use-cases/rating/add';
import getProductRatingsUseCase from '../../application/use-cases/rating/get';
import ERROR from '../../frameworks/web-server/http-error';
import ApiResponse from '../models/api-response';
import RatingEntity from '../../entities/rating-entity';

const ratingController = (ratingRepositoryInt: any, ratingRepositoryImpl: any) => {
  const repository = ratingRepositoryInt(ratingRepositoryImpl());

  /**
   * addRating
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const addRating = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const ratingData = req.body;
      const userId = ratingData.loginUserId;

      console.log('userId', userId);

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const newRating = await createRatingUseCase(ratingData, repository, userId);
      let apiResponse: ApiResponse<{ rating: RatingEntity }> = new ApiResponse<{ rating: RatingEntity }>({ rating: newRating }, 201, 'Success!');
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getProductRatings
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getProductRatings = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { productId } = req.params;

      if (!productId) {
        throw new ERROR.BadRequestError('Product ID is required');
      }

      const ratings = await getProductRatingsUseCase(productId, repository);

      if (!ratings || ratings.length === 0) {
        throw new ERROR.NotFoundError('Ratings not found');
      }

      let apiResponse: ApiResponse<{ ratings: RatingEntity[] }> = new ApiResponse<{ ratings: RatingEntity[] }>({ ratings }, 200, 'Success!');
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  return {
    addRating,
    getProductRatings,
  };
};

export default ratingController;
