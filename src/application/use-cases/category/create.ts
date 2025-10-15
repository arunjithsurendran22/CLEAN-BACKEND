import { Types } from 'mongoose';
import CategoryEntity from '../../../entities/category/category-entity';
import { CategoryRequest } from '../../../adapters/models/category/category-request';

const create = async (categoryData: CategoryRequest, categoryRepositoryInt: any): Promise<any> => {
  const categoryEntity: CategoryEntity = new CategoryEntity(
    new Types.ObjectId(),
    true,
    categoryData.categoryName,
    categoryData.sortNumber,
    categoryData.categoryIcon,
    categoryData.sku || "",
    categoryData.archived || false,
    new Types.ObjectId(categoryData.adminId),
    new Date(),
    new Types.ObjectId(categoryData.adminId),
    new Date(),
  );

  return await categoryRepositoryInt.createCategory(categoryEntity);
};

export default create;
