// src/application/use-cases/subCategory/create.ts

import { Types } from 'mongoose';
import SubCategoryEntity from '../../../entities/SubCategory/subCategory-entity';
import { SubCategoryRequest } from '../../../adapters/models/subCategory/subCategoryRequest';

const createSubCategories = async (subCategoryData: SubCategoryRequest, subCategoryRepositoryInt: any, categoryRepositoryInt: any): Promise<any> => {
  let categoryNames: string[] = [];
  if(subCategoryData.categories && subCategoryData.categories.length){
    categoryNames = await categoryRepositoryInt.findCategoryNames(subCategoryData.categories)
  }
  const subCategoryEntity: SubCategoryEntity = new SubCategoryEntity(
    new Types.ObjectId(),
    true,
    subCategoryData.subCategory,
    subCategoryData.sortNumber,
    subCategoryData.categories,
    subCategoryData.sku,
    subCategoryData.archived,
    categoryNames,
    new Types.ObjectId(subCategoryData.adminId),
    new Date(),
    new Types.ObjectId(subCategoryData.adminId),
    new Date(),
  );

  return subCategoryRepositoryInt.createSubCategory(subCategoryEntity);
};

export default createSubCategories;
