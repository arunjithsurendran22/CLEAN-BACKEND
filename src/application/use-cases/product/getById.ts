/**
 * Get single details
 * @param {string} id
 * @returns {Promise<any>}
 */
const getProductByIdUseCase = async (id: string, userId: string, productRepositoryInt: any, cartRepositoryInt: any): Promise<any> => {
  let product =  await productRepositoryInt.getProductById(id);
  let cartQuantity = 0
  if(userId){
    let cartData = await cartRepositoryInt.findCartItem(id, userId);
    if(cartData && cartData._id) cartQuantity = cartData.quantity
  } 
  return {product, cartQuantity}
};

export default getProductByIdUseCase;
