import { Model, Schema, model } from 'mongoose';
import { IPromocodeClaim } from './promocode-claim-model';

const promocodeClaimSchema: Schema<IPromocodeClaim> = new Schema<IPromocodeClaim>({
  documentStatus: { type: Boolean, required: true, default: true },
  promocodeId: { type: Schema.Types.ObjectId, ref: 'cln_Promocode', required: true },  // Ensure this is ObjectId
  promocode: { type: String, required: true },
  claimedUserId: { type: Schema.Types.ObjectId, ref: 'cln_User', default: null },
  claimedDate: { type: Date, default: Date.now },
  claimedFor: { type: String, required: true },
  createdUser: { type: Schema.Types.ObjectId, ref: 'cln_User', default: null },
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId, ref: 'cln_User', default: null },
  updatedAt: { type: Date, default: null },
});

promocodeClaimSchema.pre<IPromocodeClaim>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

const PROMOCODE_CLAIM: Model<IPromocodeClaim> = model<IPromocodeClaim>('cln_PromocodeClaim', promocodeClaimSchema);

export default PROMOCODE_CLAIM;
