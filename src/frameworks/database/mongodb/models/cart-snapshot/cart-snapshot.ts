import { Model, Schema, model } from 'mongoose';
import { ICartSnapshot } from './cart-snapshot.model'; 

const cartSnapshotSchema: Schema<ICartSnapshot> = new Schema<ICartSnapshot>({
    documentStatus: { type: Boolean, required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'cln_users', required: true },
    subTotal: { type: Number, required: true },
    aramsolDiscountAbsolute: { type: Number, default: 0 },
    aramsoleDiscountPercentage: { type: Number, default: 0 },
    promocodeApplied: { type: String, default: '' },
    promocodeDiscountAbsolute: { type: Number, default: 0 },
    promocodeDiscountPercentage: { type: Number, default: 0 },
    taxIncludedAbsolute: { type: Number, default: 0 },
    taxIncludedPercentage: { type: Number, default: 0 },
    grandTotal: { type: Number, required: true },
    createdUser: { type: Schema.Types.ObjectId, ref: 'cln_users', default: null },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId, ref: 'cln_users', default: null },
    updatedAt: { type: Date, default: Date.now }
});

// Update `updatedAt` field before saving
cartSnapshotSchema.pre<ICartSnapshot>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the model
const CART_SNAPSHOT: Model<ICartSnapshot> = model<ICartSnapshot>('cln_cart_snapshots', cartSnapshotSchema);

export default CART_SNAPSHOT;