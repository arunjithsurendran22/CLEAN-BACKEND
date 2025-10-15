import { Document, Types } from 'mongoose';

export enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

// Custom type for an array of ObjectId
export type ObjectIdArray = Types.ObjectId[];

export interface IProduct extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  productName: string;
  mrp: number;
  sellingPrice: number;
  discountPercentage: number;
  description: string;
  unit: string;
  unitQuantity: string;
  availableStockQuantity: number;
  rating: number;
  ratingCount: number;
  reviewCount: number;
  freeDeliveryAvailable: boolean;
  productStatus: Status;
  categories: ObjectIdArray; // Array of ObjectId
  subcategories: ObjectIdArray; // Array of ObjectId
  images: string[]; // Array of strings
  sku: string,
  stockAvailable: boolean,
  categoryNames: string[],
  subcategoryNames :string[]
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
