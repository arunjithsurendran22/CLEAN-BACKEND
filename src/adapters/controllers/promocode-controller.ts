import { Request, Response, NextFunction } from 'express';
import createPromocodeUseCase from '../../application/use-cases/promocode/create';
import updatePromocodeUseCase from '../../application/use-cases/promocode/update';
import deletePromocodeUseCase from '../../application/use-cases/promocode/delete';
import getPromocodesUseCase from '../../application/use-cases/promocode/get';
import getSinglePromocodeUseCase from '../../application/use-cases/promocode/findOne';
import ERROR from '../../frameworks/web-server/http-error';
import ApiResponse from '../models/api-response';
import PromocodeEntity from '../../entities/promocode-entity';
import getPromocodesHomePageUseCase from '../../application/use-cases/promocode/findAllHomepage';
import claimePromocodeUseCase from '../../application/use-cases/promocode/claimeAmount';
import getAllPromocodes from '../../application/use-cases/promocode/findAllPromocode';

const promocodeController = (
  promocodeRepositoryInt: any,
  promocodeRepositoryImpl: any,
  promocodeClaimRepositoryInt: any,
  promocodeClaimRepositoryImpl: any,
) => {
  const repository = promocodeRepositoryInt(promocodeRepositoryImpl());
  const promocodeClaimRepository = promocodeClaimRepositoryInt(promocodeClaimRepositoryImpl());

  /**
   * createPromocode
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const createPromocode = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const promocodeData = req.body;
      const adminId = req.body.adminId; // Admin ID for creating promocode

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const newPromocode = await createPromocodeUseCase(promocodeData, adminId, repository);
      let apiResponse: ApiResponse<{ promocode: PromocodeEntity }> = new ApiResponse<{ promocode: PromocodeEntity }>(
        { promocode: newPromocode },
        201,
        'Promocode created successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * updatePromocode
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const updatePromocode = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const promocodeUpdates = req.body;
      const adminId = req.body.adminId; // Admin ID for updating promocode

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const updatedPromocode = await updatePromocodeUseCase(id, promocodeUpdates, repository);

      if (!updatedPromocode) {
        throw new ERROR.NotFoundError('Promocode not found');
      }

      let apiResponse: ApiResponse<{ promocode: PromocodeEntity }> = new ApiResponse<{ promocode: PromocodeEntity }>(
        { promocode: updatedPromocode },
        200,
        'Promocode updated successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * deletePromocode
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const deletePromocode = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const adminId = req.body.adminId; // Admin ID for deleting promocode

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const deletedPromocode = await deletePromocodeUseCase(id, repository);

      if (!deletedPromocode) {
        throw new ERROR.NotFoundError('Promocode not found');
      }

      const apiResponse: ApiResponse<{ promocode: PromocodeEntity }> = new ApiResponse<{ promocode: PromocodeEntity }>(
        { promocode: deletedPromocode },
        201,
        'Promocode deleted successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getPromocodesByADmin
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getPromocodes = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const pageNumber: string = (req.query.pageNumber as string) || '';
      const pageSize: string = (req.query.pageSize as string) || '';
      const searchTag: string = (req.query.searchTag as string) || '';
      const fromDate: string = (req.query.fromDate as string) || '';
      const toDate: string = (req.query.toDate as string) || '';
      const archived: string = (req.query.toDate as string) || '';

      const { adminId } = req.body;

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const { promocodes, count, hasNext } = await getAllPromocodes(pageNumber, pageSize, searchTag, adminId, fromDate, toDate, archived, repository);

      const apiResponse: ApiResponse<{ promocodes: PromocodeEntity[]; count: number; hasNext: boolean }> = new ApiResponse<{
        promocodes: PromocodeEntity[];
        count: number;
        hasNext: boolean;
      }>({ promocodes, count, hasNext }, 200, 'Success!');

      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getSinglePromocode
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getSinglePromocodeAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const adminId = req.body;

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const promocode = await getSinglePromocodeUseCase(id, repository);

      if (!promocode) {
        throw new ERROR.NotFoundError('Promocode not found');
      }

      let apiResponse: ApiResponse<{ promocode: PromocodeEntity }> = new ApiResponse<{ promocode: PromocodeEntity }>(
        { promocode },
        200,
        'Promocode fetched successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };
  /**
   * getSinglePromocode
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getSinglePromocode = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      console.log('id', id);

      const promocode = await getSinglePromocodeUseCase(id, repository);

      console.log('promocode', promocode);

      if (!promocode) {
        throw new ERROR.NotFoundError('Promocode not found');
      }

      let apiResponse: ApiResponse<{ promocode: PromocodeEntity }> = new ApiResponse<{ promocode: PromocodeEntity }>(
        { promocode },
        200,
        'Promocode fetched successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getPromocodesByUserId
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getPromocodesUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const pageNumber: string = (req.query.pageNumber as string) || '';
      const pageSize: string = (req.query.pageSize as string) || '';
      const searchTag: string = (req.query.searchTag as string) || '';
      const { loginUserId } = req.body;

      const { promocodes, hasNext } = await getPromocodesUseCase(pageNumber, pageSize, searchTag, loginUserId, repository);

      const apiResponse: ApiResponse<{ promocodes: PromocodeEntity[]; hasNext: boolean }> = new ApiResponse<{
        promocodes: PromocodeEntity[];
        hasNext: boolean;
      }>({ promocodes, hasNext }, 200, 'Success!');

      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get promocodes for the home page
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getPromocodesHomePage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { promocodes } = await getPromocodesHomePageUseCase(repository);

      const apiResponse: ApiResponse<{ promocodes: PromocodeEntity[] }> = new ApiResponse<{
        promocodes: PromocodeEntity[];
      }>({ promocodes }, 200, 'Success!');

      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Claim promocode
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const claimePromocode = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { loginUserId, totalAmount } = req.body;
      const { promocode } = req.params;

      console.log("promocode",promocode);
      
      if (!loginUserId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      // Call the use case to get the promocode and discountAmount
      const { discountAmount } = await claimePromocodeUseCase(loginUserId, totalAmount, promocode, repository, promocodeClaimRepository);

      // Create the API response with the discountAmount
      let apiResponse: ApiResponse<{ discountAmount: number }> = new ApiResponse<{ discountAmount: number }>(
        { discountAmount },
        201,
        'Promocode claimed successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  return {
    createPromocode,
    updatePromocode,
    deletePromocode,
    getPromocodes,
    getSinglePromocodeAdmin,
    getSinglePromocode,
    getPromocodesUser,
    getPromocodesHomePage,
    claimePromocode,
  };
};

export default promocodeController;
