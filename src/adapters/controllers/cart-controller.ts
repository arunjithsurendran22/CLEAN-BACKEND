import { Request, Response, NextFunction } from 'express';
import addToCartUseCase from '../../application/use-cases/cart/create';
import updateCartItemUseCase from '../../application/use-cases/cart/update';
import removeCartItemUseCase from '../../application/use-cases/cart/delete';
import getCartByUserIdUseCase from '../../application/use-cases/cart/findAll';
import ERROR from '../../frameworks/web-server/http-error';
import ApiResponse from '../models/api-response';
import CartEntity from '../../entities/cart-entity';
import getSingleCartItemUseCase from '../../application/use-cases/cart/findOne';
import deleteAllCartItemUseCase from '../../application/use-cases/cart/deleteAll';
import getCartTotalUseCase from '../../application/use-cases/cart/total';

const cartController = (
  cartRepositoryInt: any,
  cartRepositoryImpl: any,
  productRepositoryInt: any,
  productRepositoryImpl: any,
  categoryRepositoryInt: any,
  categoryRepositoryImpl: any,
) => {
  const repository = cartRepositoryInt(cartRepositoryImpl());
  const productRepository = productRepositoryInt(productRepositoryImpl());
  const categoryRepository = categoryRepositoryInt(categoryRepositoryImpl());

  /**
   * addToCart
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const addToCart = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const cartData = req.body;
      const userId = cartData.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const newCartItem = await addToCartUseCase(cartData, repository, userId, productRepository, categoryRepository);
      const apiResponse: ApiResponse<{ cartItem: CartEntity }> = new ApiResponse<{ cartItem: CartEntity }>(
        { cartItem: newCartItem },
        201,
        'Item added to cart successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * updateCartItem
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const updateCartItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const cartUpdates = req.body;
      const userId = cartUpdates.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const updatedCartItem = await updateCartItemUseCase(id, cartUpdates, repository);

      if (!updatedCartItem) {
        throw new ERROR.NotFoundError('Cart item not found');
      }

      const apiResponse: ApiResponse<{ cartItem: CartEntity }> = new ApiResponse<{ cartItem: CartEntity }>(
        { cartItem: updatedCartItem },
        200,
        'Cart item updated successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * removeCartItem
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const removeCartItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params; //product id
      const userId = req.body.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }
      // Call the use case to delete the cart item
      await removeCartItemUseCase(id,userId, repository);

      const apiResponse: ApiResponse<{ message: string }> = new ApiResponse<{ message: string }>(
        { message: 'Cart item removed successfully!' },
        200, // statusCode
        'Cart item removed successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * removeAllCartItems
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const removeAllCartItems = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.body.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      await deleteAllCartItemUseCase(userId, repository);
      const apiResponse: ApiResponse<{ message: string }> = new ApiResponse<{ message: string }>(
        { message: 'Cart item removed successfully!' },
        200, // statusCode
        'Cart item removed successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getCartByUserId
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getCartByUserId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.body.loginUserId;

      let pageNumber: string = '';
      let pageSize: string = '';
      let contentType: string = '';

      if (req.query.pageNumber) pageNumber = req.query.pageNumber as string;
      if (req.query.pageSize) pageSize = req.query.pageSize as string;
      if (req.query.contentType) contentType = req.query.contentType as string;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const { cartItems, hasNext } = await getCartByUserIdUseCase(pageNumber, pageSize, contentType, userId, repository);

      console.log('cartItems', cartItems);

      const apiResponse: ApiResponse<{ cartItems: CartEntity[]; hasNext: boolean }> = new ApiResponse<{ cartItems: CartEntity[]; hasNext: boolean }>(
        { cartItems, hasNext },
        200,
        'Success!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getSingleCartItem
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getSingleCartItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = req.body.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const cartItem = await getSingleCartItemUseCase(id, repository);

      if (!cartItem) {
        throw new ERROR.NotFoundError('Cart item not found');
      }

      const apiResponse: ApiResponse<{ cartItem: CartEntity }> = new ApiResponse<{ cartItem: CartEntity }>(
        { cartItem },
        200,
        'Cart item fetched successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getCartTotal
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getCartTotal = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.body.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const totalAmount = await getCartTotalUseCase(userId, repository);
      const apiResponse: ApiResponse<{ totalAmount: number }> = new ApiResponse<{ totalAmount: number }>(
        { totalAmount },
        200,
        'Cart total calculated successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  return {
    addToCart,
    updateCartItem,
    removeCartItem,
    removeAllCartItems,
    getCartByUserId,
    getSingleCartItem,
    getCartTotal,
  };
};

export default cartController;
