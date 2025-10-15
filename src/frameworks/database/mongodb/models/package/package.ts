import { Model, Schema, model } from 'mongoose';
import { IPackage } from './package-model';

const packageSchema: Schema = new Schema<IPackage>({
    documentStatus: { type: Boolean, required: true, default: true },
    packageName: { type: String, required: true },
    benefits: [{ type: String, required: true }],
    MRP: { type: Number, required: true },
    sellingPrice: { type: Number, required: true },
    discountPercentage: { type: Number, required: true },
    discountAbsolute: { type: Number, required: true },
    CA: { type: Number, required: true },
    PWD: { type: Number, required: true },
    CLDAdded: { type: Number, required: true },
    CRW: { type: Number, required: true },
    sortNumber: { type: Number, required: true },
    packageDetails: { type: String, required :true },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document

packageSchema.pre<IPackage>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const PACKAGE: Model<IPackage> = model<IPackage>('cln_packages', packageSchema);
export default PACKAGE;