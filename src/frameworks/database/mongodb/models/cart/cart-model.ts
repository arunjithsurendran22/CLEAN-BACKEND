import { Document, Types } from 'mongoose';

export interface ICart extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  productId: Types.ObjectId | null;
  productName: string;
  categoryName: string;
  mrp: number;
  sellingPrice: number;
  images: string[]; 
  quantity: number;
  userId: Types.ObjectId | null;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
