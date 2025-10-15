import { Schema, model } from 'mongoose';
import { IProductDetail } from './productDetails-model';

// Define the ProductDetail schema
const productDetailSchema: Schema<IProductDetail> = new Schema<IProductDetail>({
  productName: { type: String, required: true },
  mrp: { type: Number, required: true },
  sellingPrice: { type: Number, required: true },
  discountPercentage: { type: Number, required: true },
  purchasedQuantity: { type: Number, required: true },
  images: [{type:String}]

});

// Create and export the model
const PRODUCTDETAILS = model<IProductDetail>('cln_ProductDetail', productDetailSchema);

export default PRODUCTDETAILS;
