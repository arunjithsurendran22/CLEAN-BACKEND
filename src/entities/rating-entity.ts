import { Types } from 'mongoose';

class RatingEntity {
  public _id: Types.ObjectId;
  public documentStatus: boolean;
  public userId: Types.ObjectId | null;
  public productId: Types.ObjectId | null;
  public rating: number;
  public review: string;
  public images: string[]; // Updated to an array of strings
  public createdUser: Types.ObjectId | null;
  public createdAt: Date | null;
  public updatedUser: Types.ObjectId | null;
  public updatedAt: Date | null;

  constructor(
    _id: Types.ObjectId,
    documentStatus: boolean,
    userId: Types.ObjectId | null,
    productId: Types.ObjectId | null,
    rating: number,
    review: string,
    images: string[], // Updated to an array of strings
    createdUser: Types.ObjectId | null,
    createdAt: Date | null,
    updatedUser: Types.ObjectId | null,
    updatedAt: Date | null
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.userId = userId;
    this.productId = productId;
    this.rating = rating;
    this.review = review;
    this.images = images;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default RatingEntity;
