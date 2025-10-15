import { Request, Response, NextFunction } from 'express';
import { CategoryRequest } from '../models/category/category-request';
import create from '../../application/use-cases/category/create';
import update from '../../application/use-cases/category/update';
import deleteCategoryUseCase from '../../application/use-cases/category/delete'; // Renamed import
import get from '../../application/use-cases/category/get';
import ERROR from '../../frameworks/web-server/http-error';
import CategoryEntity from '../../entities/category/category-entity';
import ApiResponse from '../models/api-response';
import getCategories from '../../application/use-cases/category/get-all';

const categoryController = (categoryRepositoryInt: any, categoryRepositoryImpl: any) => {
  const repository = categoryRepositoryInt(categoryRepositoryImpl());

  const createCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const categoryData: CategoryRequest = req.body;

      console.log('categoryData category controller', categoryData);

      if (!categoryData.adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const newCategory = await create(categoryData, repository);
      let apiResponse: ApiResponse<{ Category: CategoryEntity }> = new ApiResponse<{ Category: CategoryEntity }>(
        { Category: newCategory },
        201,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  const getCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      let pageNumber: string = '';
      let pageSize: string = '';
      let searchTag: string = '';
      let fromDate: string = '';
      let toDate: string = '';
      let archived: string = '';

      if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
      if (req.query.pageSize) pageSize = req.query.pageSize as string;
      if (req.query.searchTag) searchTag = req.query.searchTag as string;
      if (req.query.fromDate) fromDate = req.query.fromDate as string;
      if (req.query.toDate) toDate = req.query.toDate as string;
      if (req.query.archived) archived = req.query.archived as string;

      const categoryResponse = await getCategories(pageNumber, pageSize, searchTag, fromDate, toDate, archived, repository);
      let apiResponse: ApiResponse<{ categories: CategoryEntity[]; hasNext: boolean }> = new ApiResponse<{ categories: CategoryEntity[]; hasNext: boolean }>(
        categoryResponse,
        201,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  const updateCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      if (!updateData.adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const updateCategoryResponse = await update(id, updateData, repository);
      let apiResponse: ApiResponse<{ Category: CategoryEntity }> = new ApiResponse<{ Category: CategoryEntity }>(
        { Category: updateCategoryResponse },
        201,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  const deleteCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { adminId } = req.body;

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const deletCategoryResponse = await deleteCategoryUseCase(id, repository); // Updated usage
      let apiResponse: ApiResponse<{ Category: CategoryEntity }> = new ApiResponse<{ Category: CategoryEntity }>(
        { Category: deletCategoryResponse },
        201,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  const getCategoryUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      let pageNumber: string = '';
      let pageSize: string = '';

      if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
      if (req.query.pageSize) pageSize = req.query.pageSize as string;

      const categoryResponse = await get(pageNumber, pageSize, repository);
      let apiResponse: ApiResponse<{ categories: CategoryEntity[]; hasNext: boolean }> = new ApiResponse<{ categories: CategoryEntity[]; hasNext: boolean }>(
        categoryResponse,
        201,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  return {
    createCategory,
    getCategory,
    updateCategory,
    deleteCategory,
    getCategoryUsers,
  };
};

export default categoryController;