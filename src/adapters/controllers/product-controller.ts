import { Request, Response, NextFunction } from 'express';
import createProductUseCase from '../../application/use-cases/product/create';
import updateProductUseCase from '../../application/use-cases/product/update';
import deleteProductUseCase from '../../application/use-cases/product/delete';
import getProductsUseCase from '../../application/use-cases/product/get';
import getProductByIdUseCase from '../../application/use-cases/product/getById';
import ERROR from '../../frameworks/web-server/http-error';
import ApiResponse from '../models/api-response';
import { ProductRequest } from '../models/product/product-request';
import ProductEntity from '../../entities/product/product-entity';
import searchProductsUseCase from '../../application/use-cases/product/search';
import getProductsPopularDealsUseCase from '../../application/use-cases/product/popularDeals';
import getAllProducts from '../../application/use-cases/product/getAll';

const productController = (productRepositoryInt: any, productRepositoryImpl: any,
  cartRepositoryInt: any, cartRepositoryImpl: any, 
  categoryRepositoryInt: any, categoryRepositoryImpl: any,
  subCategoryRepositoryInt: any, subCategoryRepositoryImpl :any
) => {
  const repository = productRepositoryInt(productRepositoryImpl());
  const cartRepository = cartRepositoryInt(cartRepositoryImpl());
  const categoryRepository = categoryRepositoryInt(categoryRepositoryImpl());
  const subcategoryRepository = subCategoryRepositoryInt(subCategoryRepositoryImpl());


  /**
   * create
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const createProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const productData: ProductRequest = req.body;

      if (!productData.adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const newProduct = await createProductUseCase(productData, repository, categoryRepository, subcategoryRepository);
      let apiResponse: ApiResponse<{ product: ProductEntity }> = new ApiResponse<{ product: ProductEntity }>(
        { product: newProduct },
        201,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };
  /**
   * Get all
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getProducts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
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


      const { adminId } = req.body;

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const products = await getAllProducts(
        pageNumber,
        pageSize,
        searchTag,
        fromDate,
        toDate,
        archived,
        repository
      );
      let apiResponse: ApiResponse<{ products: ProductEntity[], count: number, hasNext: boolean }> = new ApiResponse<{
        products: ProductEntity[];
        count: number;
        hasNext: boolean;
      }>(products, 200, 'Success!');

      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get single details
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */

  const getProductDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { adminId } = req.body;
      const { id } = req.params;

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const productData = await getProductByIdUseCase(id, '', repository, cartRepository);
      let apiResponse: ApiResponse<{ product: ProductEntity, cartQuantity: number }> = new ApiResponse<{ product: ProductEntity, cartQuantity: number }>(productData, 200, 'Success!');
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };
  /**
   * update
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */

  const updateProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      if (!updateData.adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const updatedProduct = await updateProductUseCase(id, updateData, repository);
      let apiResponse: ApiResponse<{ product: ProductEntity }> = new ApiResponse<{ product: ProductEntity }>(
        { product: updatedProduct },
        200,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * delete
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const deleteProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { adminId } = req.body;

      if (!adminId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      const deletedProduct = await deleteProductUseCase(id, repository);
      let apiResponse: ApiResponse<{ product: ProductEntity }> = new ApiResponse<{ product: ProductEntity }>(
        { product: deletedProduct },
        200,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get all users
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getProductUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      let pageNumber: string = '';
      let pageSize: string = '';
      let searchTag: string = '';
      let contentType: string = '';
      let category: string = '';
      let rating: string = '';
      let lowestPrice: string = '';
      let highestPrice: string = '';
      let userId :string = '';
      let newest: string = "";
      let subcategory: string = "";
  
      console.log("category",category);
      console.log("rating",rating);
      console.log("lowestPrice",lowestPrice);
      

      
      if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
      if (req.query.pageSize) pageSize = req.query.pageSize as string;
      if (req.query.searchTag) searchTag = req.query.searchTag as string;
      if (req.query.contentType) contentType = req.query.contentType as string;
      if (req.query.category) category = req.query.category as string;
      if (req.query.rating) rating = req.query.rating as string;
      if (req.query.lowestPrice) lowestPrice = req.query.lowestPrice as string;
      if (req.query.highestPrice) highestPrice = req.query.highestPrice as string;
      if(req.query.userId) userId = req.query.userId as string;
      if(req.query.newest) newest = req.query.newest as string;
      if (req.query.subcategory) subcategory = req.query.subcategory as string;

  
  
      const products = await getProductsUseCase(
        userId,
        pageNumber,
        pageSize,
        searchTag,
        contentType,
        category,
        rating,
        lowestPrice,
        highestPrice,
        newest,
        subcategory,
        repository,
      );
  
     
      
      let apiResponse: ApiResponse<{ products: ProductEntity[]; hasNext: boolean }> = new ApiResponse<{
        products: ProductEntity[];
        hasNext: boolean;
      }>(products, 200, 'Success!');
  
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };
  

  /**
   * Get all getProductsPopularDeals users
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getProductsPopularDeals = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      let pageNumber: string = '';
      let pageSize: string = '';
      let searchTag: string = '';
      let contentType: string = '';

      if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
      if (req.query.pageSize) pageSize = req.query.pageSize as string;
      if (req.query.searchTag) searchTag = req.query.searchTag as string;
      if (req.query.contentType) contentType = req.query.contentType as string;

      const products = await getProductsPopularDealsUseCase(pageNumber, pageSize, searchTag, contentType, repository);
      let apiResponse: ApiResponse<{ products: ProductEntity[]; hasNext: boolean }> = new ApiResponse<{
        products: ProductEntity[];
        hasNext: boolean;
      }>(products, 200, 'Success!');

      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get single details
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */

  const getProductDetailsUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      let userId :string = '';
      if(req.query.userId) userId = req.query.userId as string;
     
      
      const productData = await getProductByIdUseCase(id, userId, repository, cartRepository);
      let apiResponse: ApiResponse<{ product: ProductEntity, cartQuantity: number }> = new ApiResponse<{ product: ProductEntity, cartQuantity: number }>(productData, 200, 'Success!');
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Search products
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const searchProducts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      let searchTag: string = '';
      let contentType: string = '';

      if (req.query.searchTag) searchTag = req.query.searchTag as string;
      if (req.query.contentType) contentType = req.query.contentType as string;

      const products = await searchProductsUseCase(searchTag, contentType, repository);
      let apiResponse: ApiResponse<{ products: ProductEntity[] }> = new ApiResponse<{
        products: ProductEntity[];
        hasNext: boolean;
      }>(products, 200, 'Success!');

      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  return {
    createProduct,
    getProducts,
    getProductDetails,
    updateProduct,
    deleteProduct,
    getProductUsers,
    getProductsPopularDeals,
    getProductDetailsUsers,
    searchProducts,
  };
};

export default productController;
