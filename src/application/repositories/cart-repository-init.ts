import CartEntity from '../../entities/cart-entity';

const cartRepositoryInt = (repository: any) => {
  /**
   * Add a new item to the cart
   * @param {CartEntity} cartEntity - The cart entity to be added
   * @returns {Promise<CartEntity>}
   */
  const addCartItem = (cartEntity: CartEntity): Promise<CartEntity> => {
    return repository.addCartItem(cartEntity);
  };

  const findCartItem = (productId: string, userId: string): Promise<CartEntity> => {
    return repository.findOneItem(productId, userId);
  };

  const updateCartQuantity = (productId: string, userId: string, updateData: any): Promise<CartEntity> => {
    return repository.findOneAndUpdate(productId, userId, updateData);
  };

  /**
   * Get cart item by ID
   * @param {string} id - The ID of the cart item
   * @returns {Promise<CartEntity>}
   */
  const getCartItemById = (id: string): Promise<CartEntity> => {
    return repository.getCartItemById(id);
  };

  /**
   * Update an existing cart item
   * @param {string} id - The ID of the cart item to be updated
   * @param {Partial<CartEntity>} cartUpdates - The updates to be applied
   * @returns {Promise<CartEntity>}
   */
  const updateCartItem = (id: string, cartUpdates: Partial<CartEntity>): Promise<CartEntity> => {
    return repository.updateCartItem(id, cartUpdates);
  };

  /**
   * Delete a cart item by ID
   * @param {string} id - The ID of the cart item to be deleted
   * @returns {Promise<void>}
   */
  const removeCartItem = (id: string, userId: string): Promise<void> => {
    return repository.removeCartItem(id, userId);
  };

  const clearAllCartItem = (userId: string): Promise<void> => {
    return repository.clearCartItem(userId);
  };

  /**
   * Get all cart items for a specific user
   * @param {string} pageNumber - The ID of the user
   * @param {string} pageSize
   * @param {string} searchTag
   * @param {string} contentType
   * @param {string} userId
   * @returns {Promise<CartEntity[]>}
   */
  const getCartItemsByUserId = (
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    contentType: string,
    userId: string,
  ): Promise<CartEntity[]> => {
    return repository.getCartItemsByUserId(pageNumber, pageSize, searchTag, contentType, userId);
  };

  /**
   * Get a single cart item by ID
   * @param {string} id - The ID of the cart item
   * @returns {Promise<CartEntity | null>}
   */
  const getSingleCartItemById = (id: string): Promise<CartEntity | null> => {
    return repository.getSingleCartItemById(id);
  };

  /**
   * Remove all cart items for a specific user
   * @param {string} userId - The ID of the user
   * @returns {Promise<void>}
   */
  const deleteAllCartItem = (userId: string): Promise<void> => {
    return repository.deleteAllCartItem(userId);
  };

  /**
   * total value
   * @param {string} userId - The ID of the user
   * @returns {Promise<void>}
   */
  const getCartTotal = (userId: string): Promise<void> => {
    return repository.getCartTotal(userId);
  };

  return {
    addCartItem,
    getCartItemById,
    updateCartItem,
    removeCartItem,
    getCartItemsByUserId,
    getSingleCartItemById,
    deleteAllCartItem,
    getCartTotal,
    findCartItem,
    updateCartQuantity,
    clearAllCartItem
  };
};

export default cartRepositoryInt;
