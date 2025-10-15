import { Types } from "mongoose";

class SubCategoryEntity {
  public _id: any;
  public documentStatus: boolean;
  public subCategory: string;
  public sortNumber: number;
  public categories: string[];
  public sku: string;
  public archived: boolean;
  public categoryNames: string[];
  public createdUser: Types.ObjectId | null;
  public createdAt: Date | null;
  public updatedUser: Types.ObjectId | null;
  public updatedAt: Date | null;

  constructor(
    _id: any,
    documentStatus: boolean,
    subCategory: string,
    sortNumber: number,
    categories: string[],
    sku: string,
    archived: boolean,
    categoryNames: string[],
    createdUser: Types.ObjectId | null,
    createdAt: Date | null,
    updatedUser: Types.ObjectId | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.subCategory = subCategory;
    this.sortNumber = sortNumber;
    this.categories = categories
    this.sku = sku;
    this.archived = archived;
    this.categoryNames = categoryNames;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default SubCategoryEntity;
