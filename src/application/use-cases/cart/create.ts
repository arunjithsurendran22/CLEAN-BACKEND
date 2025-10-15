import { Types } from 'mongoose';
import CartEntity from '../../../entities/cart-entity';
import ERROR from '../../../frameworks/web-server/http-error';

/**
 * createCartItemUseCase
 * @param {any} cartData - The data for the cart item to be created
 * @param {any} cartRepositoryInt - The interface for the cart repository
 * @param {Types.ObjectId} userId - The ID of the user creating the cart item
 * @param {any} productRepository
 * @param {any} categoryRepository
 * @returns {Promise<CartEntity>}
 */
const createCartItemUseCase = async (
  cartData: any,
  cartRepositoryInt: any,
  userId: Types.ObjectId,
  productRepository: any,
  categoryRepository: any,
): Promise<CartEntity> => {

  if(cartData.quantity <=0) throw new ERROR.InvalidInputError("Invalid quantity!");
  const product = await productRepository.getProductById(cartData.productId);

  if (!product) {
    throw new ERROR.NotFoundError('Product not found');
  }
  const categoryId = product.categories[0];
  const category = await categoryRepository.getCategoryById(categoryId);

  if (!category) {
    throw new ERROR.NotFoundError('category not found');
  }

  const findCartItem = await cartRepositoryInt.findCartItem(cartData.productId, userId)
  console.log(findCartItem)
  if(findCartItem && findCartItem._id){
    let updateData = {
      quantity: cartData.quantity
    }

    return await cartRepositoryInt.updateCartQuantity(cartData.productId, userId, updateData)

  }else{

    const cartEntity: CartEntity = new CartEntity(
      new Types.ObjectId(),
      true,
      cartData.productId ? new Types.ObjectId(cartData.productId) : null,
      product.productName,
      category.categoryName,
      product.mrp,
      product.sellingPrice,
      product.images,
      cartData.quantity || 1,
      userId,
      userId,
      cartData.createdAt || new Date(),
      userId,
      null,
    );
  
    return await cartRepositoryInt.addCartItem(cartEntity);
    
  }
};

export default createCartItemUseCase;
