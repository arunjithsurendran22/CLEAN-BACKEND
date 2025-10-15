import { Model, Schema, model } from 'mongoose';
import { IProduct } from './product-model';

const productSchema: Schema<IProduct> = new Schema<IProduct>({
  documentStatus: { type: Boolean, required: true, default: true },
  productName: { type: String, required: true },
  mrp: { type: Number, required: true },
  sellingPrice: { type: Number, required: true },
  discountPercentage: { type: Number, required: true },
  description: { type: String, required: true },
  unit: { type: String, required: true },
  unitQuantity: { type: String, required: true },
  availableStockQuantity: { type: Number, required: true },
  rating: { type: Number, required: true },
  ratingCount: { type: Number, required: true },
  reviewCount: { type: Number, required: true },
  freeDeliveryAvailable: { type: Boolean, required: true ,default: false },
  productStatus: { type: String, enum: ['active', 'inactive'], required: true },
  categories: [{ type: Schema.Types.ObjectId, ref: 'cln_categories' }],
  subcategories: [{ type: Schema.Types.ObjectId, ref: 'cln_subcategories' }],
  images: { type: [String], required: true }, // Added the images field here
  sku: { type: String, required: true, default: "" },
  stockAvailable: {type: Boolean, default :true},
  categoryNames: [{ type: String}],
  subcategoryNames: [{ type: String}],
  createdUser: { type: Schema.Types.ObjectId, ref: 'cln_users', default: null },
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId, ref: 'cln_users', default: null },
  updatedAt: { type: Date },
});

// Update `updatedAt` field before saving
productSchema.pre<IProduct>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the model
const PRODUCT: Model<IProduct> = model<IProduct>('cln_products', productSchema);

export default PRODUCT;
