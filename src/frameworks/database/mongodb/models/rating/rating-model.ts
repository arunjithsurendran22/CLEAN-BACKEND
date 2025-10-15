import { Document, Types } from 'mongoose';

// Custom type for an array of strings
export type StringArray = string[];

export interface IRating extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  userId: Types.ObjectId | null;
  productId: Types.ObjectId | null;
  rating: number;
  review: string;
  images: StringArray; // Update to an array of strings
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
