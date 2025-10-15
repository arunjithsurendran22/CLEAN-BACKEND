import { Types } from 'mongoose';
import ProductEntity from '../../../../../entities/product/product-entity';
import PRODUCT from '../../models/product/product';

/**
 * Repository implementation for Product
 * @returns {object} - Object containing repository methods
 */
const productRepositoryImpl = () => {
  /******************************************************************** */
  /**
   * Create a new product
   * @param {ProductEntity} productEntity - The product entity to be created
   * @returns {Promise<ProductEntity>}
   */
  const createProduct = async (productEntity: ProductEntity) => {
    const product = new PRODUCT(productEntity);
    return product.save();
  };

  /******************************************************************** */
  /**
   * Get all products with pagination and search functionality
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {string} searchTag - Search term
   * @param {string} contentType - Content type to filter by
   * @returns {Promise<{ products: IProduct[]; hasNext: boolean }>}
   */
  const getProducts = async (pageNumber: string, pageSize: string, searchTag: string, contentType: string) => {
    let skip = 0;
    let limit = 12;
    let hasNext = false;

    if (pageSize) limit = parseInt(pageSize);
    if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

    // Define find query
    let findQuery: any = {
      documentStatus: true,
    };

    // Apply searchTag for text fields
    if (searchTag) {
      const searchOption = {
        $or: [
          { productName: { $regex: searchTag, $options: 'i' } },
          { description: { $regex: searchTag, $options: 'i' } },
          { unit: { $regex: searchTag, $options: 'i' } },
          { unitQuantity: { $regex: searchTag, $options: 'i' } },
        ],
      };
      Object.assign(findQuery, searchOption);

      // Convert searchTag to number for numeric fields
      const numericSearchTag = parseFloat(searchTag);
      if (!isNaN(numericSearchTag)) {
        findQuery.$or.push(
          { mrp: numericSearchTag },
          { rating: numericSearchTag },
          { reviewCount: numericSearchTag },
          { sellingPrice: numericSearchTag },
        );
      }
    }

    // Apply contentType filter
    const contentTypeValues = ['image', 'video'];
    if (contentType && contentTypeValues.includes(contentType)) {
      findQuery.contentType = contentType;
    }

    // Fetch products with all fields
    const products = await PRODUCT.find(findQuery).sort({ createdAt: -1 }).skip(skip).limit(limit).exec();

    if (products.length === limit) {
      const nextProducts = await PRODUCT.find(findQuery)
        .skip(skip + limit)
        .limit(1)
        .exec();
      hasNext = nextProducts.length > 0;
    }

    return { products, hasNext };
  };
  /******************************************************************** */
  /**
   * Get a product by ID
   * @param {string} id - The ID of the product
   * @returns {Promise<ProductEntity>}
   */
  const getProductById = async (id: string) => {
    return PRODUCT.findById(id).exec();
  };

  /******************************************************************** */
  /**
   * Update a product by ID
   * @param {string} id - The ID of the product to be updated
   * @param {object} obj - The updated product data
   * @returns {Promise<ProductEntity>}
   */
  const updateProduct = async (id: string, obj: any) => {
    return PRODUCT.findByIdAndUpdate(id, obj, { new: true }).exec();
  };

  /******************************************************************** */
  /**
   * Delete a product by ID
   * @param {string} id - The ID of the product to be deleted
   * @returns {Promise<void>}
   */
  const deleteProduct = async (id: string) => {
    return PRODUCT.findByIdAndDelete(id).exec();
  };

  /******************************************************************** */
  /**
   * Get products for a specific user with pagination and filters
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {string} searchTag - Search term
   * @param {string} contentType - Content type to filter by
   * @param {string} category - Category to filter by
   * @param {string} rating - Rating to filter by
   * @param {string} lowestPrice - Minimum price to filter by
   * @param {string} highestPrice - Maximum price to filter by
   * @returns {Promise<{ products: ProductEntity[]; hasNext: boolean }>}
   */
  const getUserProducts = async (
    userId: string,
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    contentType: string,
    category: string,
    rating: string,
    lowestPrice: string,
    highestPrice: string,
    newest: string,
    subcategory: string,
  ): Promise<{ products: ProductEntity[]; hasNext: boolean }> => {
    let skip = 0;
    let limit = 12;
    let hasNext = false;

    if (pageSize) limit = parseInt(pageSize);
    if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

    const findQuery: any = { documentStatus: true, productStatus: "active" };

    // Apply searchTag for text fields
    if (searchTag) {
      findQuery.$or = [
        { productName: { $regex: searchTag, $options: 'i' } },
        { description: { $regex: searchTag, $options: 'i' } },
        { unit: { $regex: searchTag, $options: 'i' } },
        { unitQuantity: { $regex: searchTag, $options: 'i' } },
      ];

      const numericSearchTag = parseFloat(searchTag);
      if (!isNaN(numericSearchTag)) {
        findQuery.$or.push(
          { mrp: numericSearchTag },
          { rating: numericSearchTag },
          { reviewCount: numericSearchTag },
          { sellingPrice: numericSearchTag },
        );
      }
    }

    // Apply contentType filter
    if (contentType) {
      findQuery.contentType = contentType;
    }

    // Apply category filter
    if (category) {
      findQuery.categories = new Types.ObjectId(category);
    }

    // Apply category filter
    if (subcategory) {
      findQuery.subcategories = new Types.ObjectId(subcategory);
    }

    // Apply rating filter
    if (rating) {
      findQuery.rating = { $gte: parseFloat(rating) };
    }

    // Apply price filters
    if (lowestPrice) {
      Object.assign(findQuery, {
        sellingPrice: {
          $gte: parseFloat(lowestPrice),
        },
      });
    }

    if (highestPrice) {
      Object.assign(findQuery, {
        sellingPrice: {
          $lte: parseFloat(highestPrice),
        },
      });
    }

    if (lowestPrice && highestPrice) {
      Object.assign(findQuery, {
        sellingPrice: {
          $gte: parseFloat(lowestPrice),
          $lte: parseFloat(highestPrice),
        },
      });
    }

    const lookupcart = {
      $lookup: {
        from: 'cln_carts',
        let: { userId: { $toObjectId: userId }, productId:"$_id", documentStatus: true },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  {
                    $eq: ['$userId', '$$userId'],
                  },
                  {
                    $eq: ['$productId', '$$productId'],
                  },
                  {
                    $eq: ['$documentStatus', '$$documentStatus'],
                  },
                ],
              },
            },
          },
        ],
        as: 'cartDetails',
      },
    };

    const addField = {
      $addFields: {
        cart: { $cond: { if: { $gt: [{ $size: '$cartDetails' }, 0] }, then: true, else: false } },
      },
    };

    let project = {
      $project: {
        _id: 1,
        productName: 1,
        mrp: 1,
        sellingPrice: 1,
        discountPercentage: 1,
        description: 1,
        unit: 1,
        unitQuantity: 1,
        availableStockQuantity: 1,
        rating: 1,
        ratingCount: 1,
        reviewCount: 1,
        freeDeliveryAvailable: 1,
        categoryId: 1,
        productStatus: 1,
        categories: 1,
        subcategories: 1,
        images: 1,
        createdAt:1,
        cart: 1,
      },
    };

    let sortQuery: any =  { createdAt: 1 } 

    if(newest && newest == 'true'){
      sortQuery = { createdAt: -1 } 
    }

    let products = [];

    let totalProductsCount = 0;
    //find count
    const countData = await PRODUCT.aggregate([
      { $match: findQuery }, 
      { $count: 'documentCount' }
    ]);

    if (countData && countData.length && countData[0].documentCount) totalProductsCount = countData[0].documentCount;
    //update limit parameter if no limit provided
    if (!limit) limit = totalProductsCount;

    if (!limit) limit = totalProductsCount;

    if (!userId) {
      products = await PRODUCT.aggregate([
        { $match: findQuery },
        {
          $addFields: {
            cart: false,
          },
        },
        project,
        {$sort:sortQuery},
        { $skip: skip },
        { $limit: limit },
      ]);
    } else {
      products = await PRODUCT.aggregate([
        { $match: findQuery },
        lookupcart,
        addField,
        project,
        {$sort:sortQuery},
        { $skip: skip },
        { $limit: limit },
      ]);
    }
    if (totalProductsCount > skip + limit) hasNext = true;

    return { products, hasNext };
  };

  const getAllProducts = async (pageNumber: string, pageSize: string, searchTag:string, fromDate: string, toDate: string, archived: string) => {
    let skip = 0;
    let limit = 12;
    let hasNext = false;

    if (pageSize) limit = parseInt(pageSize);
    if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

    // Define find query
    let findQuery: any = {
      documentStatus: true,
    };

    // Apply searchTag for text fields
    if (searchTag) {
      const searchOption = {
        $or: [
          { productName: { $regex: searchTag, $options: 'i' } },
          { sku: { $regex: searchTag, $options: 'i' } }
        ],
      };
      Object.assign(findQuery, searchOption);
    }

    if (archived && archived == 'true') {
      console.log(archived)
      findQuery.productStatus = 'inactive'
    } else if (archived && archived == 'false') {
      findQuery.productStatus = 'active'
    }

    if (fromDate && toDate) {
      const dateFrom = new Date(fromDate);
      dateFrom.setHours(0, 0, 0, 0);
      const dateTo = new Date(toDate);
      dateTo.setHours(23, 59, 59, 999);

      findQuery.createdAt = {
        $gte: dateFrom,
        $lte: dateTo,
      };

    } else if (fromDate) {
      const dateFrom = new Date(fromDate);
      dateFrom.setHours(0, 0, 0, 0);

      findQuery.createdAt = {
        $gte: dateFrom,
      };

    } else if (toDate) {
      const dateTo = new Date(toDate);
      dateTo.setHours(23, 59, 59, 999);

      findQuery.createdAt = {
        $lte: dateTo,
      };
    }

    if (archived && archived == 'true') {
      console.log(archived)
      findQuery.productStatus = 'inactive'
    } else if (archived && archived == 'false') {
      findQuery.productStatus = 'active'
    }

    const count = await PRODUCT.countDocuments(findQuery);
    if (!limit) limit = count;
    const product = await PRODUCT.aggregate([
      {
        $match: findQuery
      },
      {
        $skip: skip
      },
      {
        $limit: limit
      }
    ]);

    if (count > skip + limit) hasNext = true;

    return { products: product, count: count, hasNext: hasNext };
  };

  /**
   * Get all products getProductsPopularDeals
   * @param {string} pageNumber - Number of products to skip
   * @param {string} pageSize - Maximum number of products to return
   * @param {string} searchTag - Search term
   * @param {string} contentType - Content type to filter by
   * @returns {Promise<{ products: IProduct[]; hasNext: boolean }>}
   */
  const getProductsPopularDeals = async (pageNumber: string, pageSize: string, searchTag: string, contentType: string) => {
    let skip = 0;
    let limit = 12;
    let hasNext = false;

    if (pageSize) limit = parseInt(pageSize);
    if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

    // Define find query
    let findQuery: any = {
      documentStatus: true,
      productStatus: "active"
    };

    // Apply searchTag for text fields
    if (searchTag) {
      const searchOption = {
        $or: [
          { productName: { $regex: searchTag, $options: 'i' } },
          { description: { $regex: searchTag, $options: 'i' } },
          { unit: { $regex: searchTag, $options: 'i' } },
          { unitQuantity: { $regex: searchTag, $options: 'i' } },
        ],
      };
      Object.assign(findQuery, searchOption);

      // Convert searchTag to number for numeric fields
      const numericSearchTag = parseFloat(searchTag);
      if (!isNaN(numericSearchTag)) {
        findQuery.$or.push(
          { mrp: numericSearchTag },
          { rating: numericSearchTag },
          { reviewCount: numericSearchTag },
          { sellingPrice: numericSearchTag },
        );
      }
    }

    // Apply contentType filter
    const contentTypeValues = ['image', 'video'];
    if (contentType && contentTypeValues.includes(contentType)) {
      findQuery.contentType = contentType;
    }

    // Fetch products with all fields, sorted by discount percentage descending
    const products = await PRODUCT.find(findQuery)
      .sort({ discountPercentage: -1, createdAt: -1 }) // Sort by discount percentage first, then createdAt
      .skip(skip)
      .limit(limit)
      .exec();

    if (products.length === limit) {
      const nextProducts = await PRODUCT.find(findQuery)
        .skip(skip + limit)
        .limit(1)
        .exec();
      hasNext = nextProducts.length > 0;
    }

    return { products, hasNext };
  };

  /**
   * Search products with pagination and search functionality
  
   * @param {string} searchTag - Search term
   * @param {string} contentType - Content type to filter by
   * @returns {Promise<{ products: IProduct[]; hasNext: boolean }>}
   */
  const searchProducts = async (searchTag: string, contentType: string) => {
    // Define find query
    let findQuery: any = {
      documentStatus: true,
      productStatus: "active"
    };

    // Apply searchTag for text fields
    if (searchTag !== null) {
      const searchOption = {
        $or: [
          { productName: { $regex: searchTag, $options: 'i' } },
          { unit: { $regex: searchTag, $options: 'i' } },
          { unitQuantity: { $regex: searchTag, $options: 'i' } },
        ],
      };
      Object.assign(findQuery, searchOption);

      // Convert searchTag to number for numeric fields
      const numericSearchTag = parseFloat(searchTag);
      if (!isNaN(numericSearchTag)) {
        findQuery.$or.push(
          { mrp: numericSearchTag },
          { rating: numericSearchTag },
          { reviewCount: numericSearchTag },
          { sellingPrice: numericSearchTag },
        );
      }
    }

    // Apply contentType filter
    const contentTypeValues = ['image', 'video'];
    if (contentType && contentTypeValues.includes(contentType)) {
      findQuery.contentType = contentType;
    }

    // Fetch products with all fields
    const products = await PRODUCT.find(findQuery).sort({ createdAt: -1 }).exec();

    return { products };
  };

  return {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getUserProducts,
    getProductsPopularDeals,
    searchProducts,
    getAllProducts
  };
};

export default productRepositoryImpl;
