import { Types } from 'mongoose';
import CartEntity from '../../../../entities/cart-entity';
import CART from '../models/cart/cart';
import PRODUCT from '../models/product/product';

/**
 * Repository implementation for Cart
 * @returns {object} - Object containing repository methods
 */
const cartRepositoryImpl = () => {
  /**
   * Add a new item to the cart
   * @param {CartEntity} cartEntity - The cart entity to be added
   * @returns {Promise<CartEntity>}
   */
  const addCartItem = async (cartEntity: CartEntity): Promise<CartEntity> => {
    const cart = new CART(cartEntity);
    return cart.save();
  };

  /**
 * Get all cart items for a specific user
 * @param {string} pageNumber - The page number
 * @param {string} pageSize - The page size
 * @param {string} contentType - Content type to filter by
 * @param {string} userId - The ID of the user
 * @returns {Promise<{ cartItems: CartEntity[], hasNext: boolean }>}
 */
const getCartItemsByUserId = async (
  pageNumber: string,
  pageSize: string,
  contentType: string,
  userId: string,
): Promise<{ cartItems: CartEntity[], hasNext: boolean }> => {
  let skip = 0;
  let limit = 12; // Default page size
  let hasNext = false;

  if (pageSize) limit = parseInt(pageSize);
  if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

  // Define find query
  let findQuery: any = {
    userId,
    documentStatus :true
  };

  // Apply contentType filter
  if (contentType) {
    findQuery.contentType = contentType;
  }

  //get count         
  const count = await CART.countDocuments(findQuery);

  if (!pageSize) limit = count;

  // Fetch cart items
  const cartItems = await CART.find(findQuery).skip(skip).limit(limit).exec();

  if (count > skip + limit) hasNext = true;

  return { cartItems, hasNext };
};


  /**
   * Update an existing cart item
   * @param {string} id - The ID of the cart item to be updated
   * @param {Partial<CartEntity>} cartUpdates - The updates to be applied
   * @returns {Promise<CartEntity | null>}
   */
  const updateCartItem = async (id: string, cartUpdates: Partial<CartEntity>) => {
    return await CART.findByIdAndUpdate(id, cartUpdates, { new: true }).exec();
  };

  /**
   * Delete a cart item by ID
   * @param {string} id - The ID of the cart item to be deleted
   * @returns {Promise<void>}
   */
  const removeCartItem = async (id: string, userId: string) => {
    return await CART.deleteMany({productId: new Types.ObjectId(id), userId: new Types.ObjectId(userId)})
  };

  const clearCartItem = async (userId: string) => {
    return await CART.deleteMany({userId: new Types.ObjectId(userId)})
  };

  /**
   * Get cart item by ID
   * @param {string} id - The ID of the cart item
   * @returns {Promise<CartEntity | null>}
   */
  const getSingleCartItemById = async (id: string): Promise<CartEntity | null> => {
    return CART.findById(id).exec();
  };

  /**
   * Remove all cart items for a specific user
   * @param {string} userId - The ID of the user
   * @returns {Promise<void>}
   */
  const deleteAllCartItem = async (userId: string) => {
    return await CART.deleteMany({ userId }).exec();
  };

  /**
   * Calculate the total amount for a user's cart
   * @param {string} userId - The ID of the user
   * @returns {Promise<number>} - The total amount
   */
  const getCartTotal = async (userId: string): Promise<number> => {
    const cartItems = await CART.find({ userId, documentStatus: true }).exec();
    let totalAmount = 0;

    for (const cartItem of cartItems) {
      const product = await PRODUCT.findById(cartItem.productId).exec();
      if (product) {
        totalAmount += product.sellingPrice * cartItem.quantity;
      }
    }

    return totalAmount;
  };

  const findOneItem = async (productId: string, userId: string) => {
    return await CART.findOne({productId: new Types.ObjectId(productId), userId: new Types.ObjectId(userId), documentStatus :true})
  }

  const findOneAndUpdate = async (productId: string, userId: string, updateData :any) => {
    return await CART.findOneAndUpdate({productId: new Types.ObjectId(productId), userId: new Types.ObjectId(userId), documentStatus :true}, updateData, {new :true})
  }

  return {
    addCartItem,
    getCartItemsByUserId,
    updateCartItem,
    removeCartItem,
    getSingleCartItemById,
    deleteAllCartItem,
    getCartTotal,
    findOneItem,
    findOneAndUpdate,
    clearCartItem
  };
};

export default cartRepositoryImpl;
