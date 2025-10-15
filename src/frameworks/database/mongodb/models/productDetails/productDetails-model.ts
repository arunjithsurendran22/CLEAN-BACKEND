import { Document } from 'mongoose';

// Define the interface for the ProductDetail
export interface IProductDetail extends Document {
  productName: string;
  mrp: number;
  sellingPrice: number;
  discountPercentage: number;
  purchasedQuantity: number;
  images: Array<string>
}