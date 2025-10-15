import { Document, Types } from 'mongoose';

export interface ICategory extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  categoryName: string;
  sortNumber: number;
  categoryIcon: string;
  sku: string;
  archived: boolean;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
