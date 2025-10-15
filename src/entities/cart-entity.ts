import { Types } from 'mongoose';

class CartEntity {
  public _id: Types.ObjectId;
  public documentStatus: boolean;
  public productId: Types.ObjectId | null;
  public productName: string;
  public categoryName: string;
  public mrp: number;
  public sellingPrice: number;
  public images: string[];
  public quantity: number;
  public userId: Types.ObjectId | null;
  public createdUser: Types.ObjectId | null;
  public createdAt: Date | null;
  public updatedUser: Types.ObjectId | null;
  public updatedAt: Date | null;

  constructor(
    _id: Types.ObjectId,
    documentStatus: boolean,
    productId: Types.ObjectId | null,
    productName: string,
    categoryName: string,
    mrp: number,
    sellingPrice: number,
    images: string[],
    quantity: number,
    userId: Types.ObjectId | null,
    createdUser: Types.ObjectId | null,
    createdAt: Date | null,
    updatedUser: Types.ObjectId | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.productId = productId;
    this.productName = productName;
    this.categoryName = categoryName;
    this.mrp = mrp;
    this.sellingPrice = sellingPrice;
    this.images = images;
    this.quantity = quantity;
    this.userId = userId;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default CartEntity;
