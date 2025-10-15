import { Types } from 'mongoose';
import SubCategoryEntity from '../../../../../entities/SubCategory/subCategory-entity';
import SUBCATEGORY from '../../models/subcategory/subcategory';

const subCategoryRepositoryImpl = () => {
  const createSubCategory = async (subCategoryEntity: SubCategoryEntity) => {
    const category = new SUBCATEGORY(subCategoryEntity);
    return category.save();
  };

  const getSubCategory = async (skip: string, limit: string) => {
    // const categories = await SUBCATEGORY.find()
    //   .skip(parseInt(skip))
    //   .limit(parseInt(limit))
    //   .exec();
    if(!skip) skip = "0";
    if(!limit) limit = "100";
    const categories = await SUBCATEGORY.aggregate([
      {
        // Lookup to join categories with products
        $lookup: {
          from: 'cln_products', // The name of the products collection
          localField: '_id', // The field from categories collection
          foreignField: 'subcategories', // The field from products collection that references category IDs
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
        $skip: parseInt(skip)
      },
      {
        $limit: parseInt(limit)
      }
    ]);
    return { subCategory: categories, hasNext: false };
  };

  const getAllSubCategory = async (pageNumber: string, pageSize: string, searchTag:string, fromDate: string, toDate: string, archived: string, category: string) => {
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
          { subCategory: { $regex: searchTag, $options: 'i' } },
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

    if(category) {
      findQuery.categories = (new Types.ObjectId(category));
    }

    const count = await SUBCATEGORY.countDocuments(findQuery);
    if (!limit) limit = count;
    const categories = await SUBCATEGORY.aggregate([
      {
        $match: findQuery
      },
      {
        // Lookup to join categories with products
        $lookup: {
          from: 'cln_products', // The name of the products collection
          localField: '_id', // The field from categories collection
          foreignField: 'subcategories', // The field from products collection that references category IDs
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
        }
      },
      {
        $skip: skip
      },
      {
        $limit: limit
      }
    ]);

    if (count > skip + limit) hasNext = true;

    return { subCategory: categories, count: count, hasNext: hasNext };
  };

  const updateSubCategory = async (id: string, obj: any) => {
    return SUBCATEGORY.findByIdAndUpdate(id, obj, { new: true }).exec();
  };

  const deleteSubCategory = async (id: string) => {
    return SUBCATEGORY.findByIdAndDelete(id).exec();
  };

  // Method for user-specific operations
  const getUserSubCategories = async (skip: string, limit: string, categoryId: string) => {
    if(!skip) skip = "0";
    if(!limit) limit = "100";
    let matchCondition: any = {
      documentStatus: true
    }
    if(categoryId){
      matchCondition.categories = new Types.ObjectId(categoryId)
    }
    // const categories = await SUBCATEGORY.find()
    //   .skip(parseInt(skip))
    //   .limit(parseInt(limit))
    //   .exec();
    const count = await SUBCATEGORY.countDocuments(matchCondition).exec();
    const categories = await SUBCATEGORY.aggregate([
      {$match: matchCondition},
      {
        // Lookup to join categories with products
        $lookup: {
          from: 'cln_products', // The name of the products collection
          localField: '_id', // The field from categories collection
          foreignField: 'subcategories', // The field from products collection that references category IDs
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
        $skip: parseInt(skip)
      },
      {
        $limit: parseInt(limit)
      }
    ]);
    return { subCategory: categories, count: count };
  };

  const getSubCategoryNames = async (subcategories: string[]) => {
    if(!subcategories || !subcategories.length){
      return [];
    }else{
      let mappedSubCategory = subcategories.map((subcategory)=> new Types.ObjectId(subcategory));
      let subcategoryResults = await SUBCATEGORY.find({ _id:{ $in: mappedSubCategory } });
      if(subcategoryResults && subcategoryResults.length){
        return subcategoryResults.map((subcategoryItem)=> subcategoryItem.subCategory);
      }else{
        return []
      }
    }
  }

  return {
    createSubCategory,
    getSubCategory,
    updateSubCategory,
    deleteSubCategory,
    getUserSubCategories,
    getAllSubCategory,
    getSubCategoryNames
  };
};

export default subCategoryRepositoryImpl;
