import { Model, Schema, model } from 'mongoose';
import { IRating } from './rating-model';

const ratingSchema: Schema<IRating> = new Schema<IRating>({
  documentStatus: { type: Boolean, required: true, default: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  productId: { type: Schema.Types.ObjectId, ref: 'Product', default: null },
  rating: { type: Number, required: true },
  review: { type: String, required: true },
  images: [{ type: String }], // Update to an array of strings
  createdUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  updatedAt: { type: Date, default: null },
});

// Update `updatedAt` field before saving
ratingSchema.pre<IRating>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the model
const RATING: Model<IRating> = model<IRating>('cln_Rating', ratingSchema);

export default RATING;
