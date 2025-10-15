import { Types } from 'mongoose';
import CategoryEntity from '../../../../../entities/category/category-entity';
import CATEGORY from '../../models/category/category';

const categoryRepositoryImpl = () => {
  const createCategory = async (categoryEntity: CategoryEntity) => {
    const category = new CATEGORY(categoryEntity);
    return category.save();
  };

  /**
   * Get categories with pagination and filters
   * @returns {Promise<{ category: CategoryEntity[]; }>}
   */
  const getCategory = async (): Promise<{ category: CategoryEntity[], hasNext: boolean }> => {
    // Fetch categories with all fields
    //const categories = await CATEGORY.find().exec();
    const categories = await CATEGORY.aggregate([
      {
        // Lookup to join categories with products
        $lookup: {
          from: 'cln_products', // The name of the products collection
          localField: '_id', // The field from categories collection
          foreignField: 'categories', // The field from products collection that references category IDs
          as: 'products', // The name of the field where the joined products will be stored
        },
      },
      {
        // Add a new field 'productCount' with the size of the products array
        $addFields: {
          productCount: { $size: '$products' },
        },
      },
      {
        // Exclude the joined products array if you don't want to include it in the result
        $project: {
          products: 0,
        },
      },
    ]);

    return { category: categories, hasNext: false };
  };

  const getAll = async (pageNumber: string, pageSize: string, searchTag: string, fromDate: string, toDate: string, archived: string): Promise<{ category: CategoryEntity[], count: number, hasNext: boolean }> => {
    // Fetch categories with all fields
    //const categories = await CATEGORY.find().exec();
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
          { categoryName: { $regex: searchTag, $options: 'i' } },
          { sku: { $regex: searchTag, $options: 'i' } }
        ],
      };
      Object.assign(findQuery, searchOption);
    }

    if (archived && archived == 'true') {
      findQuery.archived = true
    } else if (archived && archived == 'false') {
      findQuery.archived = false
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

    if(archived && archived == 'true'){
      findQuery.archived = true
    }else if (archived && archived == 'false') {
      findQuery.archived = false
    }

    const count = await CATEGORY.countDocuments(findQuery);
    if (!limit) limit = count;


    const categories = await CATEGORY.aggregate([
      {
        $match: findQuery
      },
      {
        // Lookup to join categories with products
        $lookup: {
          from: 'cln_products', // The name of the products collection
          localField: '_id', // The field from categories collection
          foreignField: 'categories', // The field from products collection that references category IDs
          as: 'products', // The name of the field where the joined products will be stored
        },
      },
      {
        // Add a new field 'productCount' with the size of the products array
        $addFields: {
          productCount: { $size: '$products' },
        },
      },
      {
        // Exclude the joined products array if you don't want to include it in the result
        $project: {
          products: 0,
        },
      },
      {
        $skip :skip
      },
      {
        $limit: limit
      }
    ]);

    if (count > skip + limit) hasNext = true;

    return { category: categories, count :count, hasNext: hasNext };
  };


  const updateCategory = async (id: string, obj: any) => {
    return CATEGORY.findByIdAndUpdate(id, obj, { new: true }).exec();
  };

  const deleteCategory = async (id: string) => {
    return CATEGORY.findByIdAndDelete(id).exec();
  };

  const getCategoryById = async (id: string) => {
    return CATEGORY.findById(id).exec();
  };

  const getCategoryNames = async (categories: string[]) => {
    if(!categories || !categories.length){
      return [];
    }else{
      let mappedCategory = categories.map((category)=> new Types.ObjectId(category));
      let categoryResults = await CATEGORY.find({ _id:{ $in: mappedCategory } });
      if(categoryResults && categoryResults.length){
        return categoryResults.map((categoryItem)=> categoryItem.categoryName);
      }else{
        return []
      }
    }
  }

  return {
    createCategory,
    getCategory,
    updateCategory,
    deleteCategory,
    getCategoryById,
    getAll,
    getCategoryNames
  };
};

export default categoryRepositoryImpl;
