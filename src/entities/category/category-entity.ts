import { Types } from "mongoose";

class CategoryEntity {
  public _id: any;
  public documentStatus: boolean;
  public categoryName: string;
  public sortNumber: number;
  public categoryIcon: string;
  public sku: string;
  public archived: boolean;
  public createdUser: Types.ObjectId | null;
  public createdAt: Date | null;
  public updatedUser:  Types.ObjectId | null;
  public updatedAt: Date | null;

  constructor(
    _id: any,
    documentStatus: boolean,
    categoryName: string,
    sortNumber: number,
    categoryIcon: string,
    sku: string,
    archived: boolean,
    createdUser:  Types.ObjectId | null,
    createdAt: Date | null,
    updatedUser:  Types.ObjectId | null,
    updatedAt: Date | null
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.categoryName = categoryName;
    this.sortNumber = sortNumber;
    this.categoryIcon = categoryIcon;
    this.sku = sku;
    this.archived = archived;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default CategoryEntity;
