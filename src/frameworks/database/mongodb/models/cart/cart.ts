import { Model, Schema, model } from 'mongoose';
import { ICart } from './cart-model'; 

const cartSchema: Schema<ICart> = new Schema<ICart>({
  documentStatus: { type: Boolean, required: true, default: true },
  productId: { type: Schema.Types.ObjectId, ref: 'Product', default: null },
  productName: { type: String, required: true },
  categoryName: { type: String },
  mrp:{ type: Number, required: false },
  sellingPrice: { type: Number, required: true },
  images: { type: [String], required: true },
  quantity: { type: Number, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  createdUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  updatedAt: { type: Date, default: null },
});

// Update `updatedAt` field before saving
cartSchema.pre<ICart>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the model
const CART: Model<ICart> = model<ICart>('cln_carts', cartSchema);

export default CART;
