import { Model, Schema, model } from 'mongoose';
import { IPurchasedPackage, PurchaseStatus } from './purchased-package-model';

const purchasedPackageSchema: Schema = new Schema<IPurchasedPackage>({
    documentStatus: { type: Boolean, required: true, default: true },
    userId: { type: Schema.Types.ObjectId, required: true },
    orgId: { type: String, required: true },
    packageId: { type: Schema.Types.ObjectId, required: true },
    packageName: { type: String, required: true },
    amountPaid: { type: Number, required: true },
    orderId: { type: String, required: true },
    paymentId: { type: String, default:'' },
    receipt: { type: String, required: true },
    purchaseStatus: { type: String, enum: PurchaseStatus, required: true },
    purchasedAt: { type: Date, required: true },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now },
    deviceType: { type: String, default:'' }
});

// Update the `updatedAt` field before saving the document

purchasedPackageSchema.pre<IPurchasedPackage>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const PURCHASED_PACKAGE: Model<IPurchasedPackage> = model<IPurchasedPackage>('cln_purchased_packages', purchasedPackageSchema);
export default PURCHASED_PACKAGE;