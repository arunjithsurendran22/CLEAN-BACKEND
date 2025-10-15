import { Request, Response, NextFunction } from 'express';
import createSubCategories from '../../application/use-cases/subCategory/create';
import update from '../../application/use-cases/subCategory/update';
import deleteSubCategoryUseCase from '../../application/use-cases/subCategory/delete';
import get from '../../application/use-cases/subCategory/get';
import ERROR from '../../frameworks/web-server/http-error';
import SubCategoryEntity from '../../entities/SubCategory/subCategory-entity';
import ApiResponse from '../models/api-response';
import { SubCategoryRequest } from '../models/subCategory/subCategoryRequest';

const subCategoryController = (subCategoryRepositoryInt: any, subCategoryRepositoryImpl: any, categoryRepositoryInt: any, categoryRepositoryImpl: any) => {
  const repository = subCategoryRepositoryInt(subCategoryRepositoryImpl());
  const categoryRepository = categoryRepositoryInt(categoryRepositoryImpl());

  const createSubCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const subCategoryData: SubCategoryRequest = req.body;

      console.log('subCategoryData', subCategoryData);

      if (!subCategoryData.adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const newSubCategory = await createSubCategories(subCategoryData, repository, categoryRepository);
      let apiResponse: ApiResponse<{ subCategory: SubCategoryEntity }> = new ApiResponse<{ subCategory: SubCategoryEntity }>(
        { subCategory: newSubCategory },
        201,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  const getSubCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      let pageNumber: string = '';
      let pageSize: string = '';
      let searchTag: string = '';
      let fromDate: string = '';
      let toDate: string = '';
      let archived: string = '';
      let category: string = '';

      if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
      if (req.query.pageSize) pageSize = req.query.pageSize as string;
      if (req.query.searchTag) searchTag = req.query.searchTag as string;
      if (req.query.fromDate) fromDate = req.query.fromDate as string;
      if (req.query.toDate) toDate = req.query.toDate as string;
      if (req.query.archived) archived = req.query.archived as string;
      if(req.query.category) category = req.query.category as string;
      const { adminId } = req.body;

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const result = await get(pageNumber as string, pageSize as string, searchTag, fromDate, toDate, archived, category, repository);
      let apiResponse: ApiResponse<{ subCategory: SubCategoryEntity[]; count: number, hasNext: boolean }> = new ApiResponse<{
        subCategory: SubCategoryEntity[];
        count: number,
        hasNext: boolean;
      }>({ subCategory: result.subCategory, count: result.count,  hasNext: result.hasNext }, 200, 'Success!');
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  const updateSubCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      if (!updateData.adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const updateCategoryResponse = await update(id, updateData, repository);
      let apiResponse: ApiResponse<{ subCategory: SubCategoryEntity }> = new ApiResponse<{ subCategory: SubCategoryEntity }>(
        { subCategory: updateCategoryResponse },
        200,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  const deleteSubCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { adminId } = req.body;

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const deleteCategoryResponse = await deleteSubCategoryUseCase(id, repository);
      let apiResponse: ApiResponse<{ subCategory: SubCategoryEntity }> = new ApiResponse<{ subCategory: SubCategoryEntity }>(
        { subCategory: deleteCategoryResponse },
        200,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  const getSubCategoryUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      let skip: string = '';
      let limit: string = '';
      let categoryId: string = '';

      if (req.query.skip) skip = req.query.skip as string;
      if (req.query.limit) limit = req.query.limit as string;
      if (req.query.categoryId) categoryId = req.query.categoryId as string;
      const { loginUserId } = req.body;

      if (!loginUserId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const categoryResponse = await repository.getUserSubCategories(skip as string, limit as string, categoryId as string);
      let apiResponse: ApiResponse<{ subCategory: SubCategoryEntity[]; count: number }> = new ApiResponse<{
        subCategory: SubCategoryEntity[];
        count: number;
      }>({ subCategory: categoryResponse.subCategory, count: categoryResponse.count }, 200, 'Success!');
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  return {
    createSubCategory,
    getSubCategory,
    updateSubCategory,
    deleteSubCategory,
    getSubCategoryUsers,
  };
};

export default subCategoryController;
