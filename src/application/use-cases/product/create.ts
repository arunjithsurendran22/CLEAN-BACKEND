import { Types } from 'mongoose';
import ProductEntity from '../../../entities/product/product-entity';
import { ProductRequest } from '../../../adapters/models/product/product-request';

/**
 * create
 * @param {ProductRequest} productData
 * @returns {Promise<ProductEntity>}
 */
const createProductUseCase = async (productData: ProductRequest, productRepositoryInt: any, categoryRepositoryInt :any, subcategoryRepositoryInt: any): Promise<any> => {
  let categoryNames: string[] = [];
  if(productData.categories && productData.categories.length){
    categoryNames = await categoryRepositoryInt.findCategoryNames(productData.categories)
  }

  let subcategoryNames: string[] = [];
  if(productData.subcategories && productData.subcategories.length){
    subcategoryNames = await subcategoryRepositoryInt.findSubCategoryNames(productData.subcategories)
  }

  const productEntity: ProductEntity = new ProductEntity(
    new Types.ObjectId(),
    true,
    productData.productName,
    productData.mrp,
    productData.sellingPrice,
    productData.discountPercentage,
    productData.description,
    productData.unit,
    productData.unitQuantity,
    productData.availableStockQuantity,
    productData.rating || 0,
    productData.ratingCount || 0,
    productData.reviewCount || 0,
    false,
    productData.productStatus,
    productData.categories.map((id) => new Types.ObjectId(id)), // Convert string IDs to ObjectId
    productData.subcategories.map((id) => new Types.ObjectId(id)), // Convert string IDs to ObjectId
    productData.images,
    productData.sku,
    productData.stockAvailable,
    categoryNames,
    subcategoryNames,
    productData.createdUser ? new Types.ObjectId(productData.adminId) : null,
    productData.createdAt || new Date(), // Default to current date if not provided
    productData.updatedUser ? new Types.ObjectId(productData.adminId) : null,
    productData.updatedAt || null, // Optional, can be null
  );

  return productRepositoryInt.createProduct(productEntity);
};

export default createProductUseCase;
