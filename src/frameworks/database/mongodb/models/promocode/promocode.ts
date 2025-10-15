import { Model, Schema, model } from 'mongoose';
import { IPromocode } from './promocode-model';

const promocodeSchema: Schema<IPromocode> = new Schema<IPromocode>({
  documentStatus: { type: Boolean, required: true, default: true },
  title: { type: String, default: null },
  description: { type: String, required: true },
  promocode: { type: String, required: true },
  tag: { type: String, required: true },
  startDate: { type: Date, default: null },
  endDate: { type: Date, default: null },
  capacity: { type: Number, required: true },
  claimedCount: { type: Number, default: 0 },
  hasClaimLimit: { type: Boolean, default: false },
  discountPercentage: { type: Number, required: true },
  upToAmount: { type: Number, required: true },
  bannerImageUrl: { type: String, required: true },
  homePageListing: { type: Boolean, default: false },
  archived: { type: Boolean, default: false },
  createdUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  updatedAt: { type: Date, default: null },
});

// Update `updatedAt` field before saving
promocodeSchema.pre<IPromocode>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the model
const PROMOCODE: Model<IPromocode> = model<IPromocode>('cln_Promocode', promocodeSchema);

export default PROMOCODE;
