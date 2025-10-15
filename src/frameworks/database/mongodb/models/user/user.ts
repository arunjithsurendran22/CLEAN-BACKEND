import { Model, Schema, model } from 'mongoose';
import { IUser } from './user-model';

const userSchema: Schema = new Schema<IUser>({
    documentStatus: { type: Boolean, required: true, default: true },
    name: { type: String },
    countryCode: { type: String, required: true },
    mobileNumber: { type: String, required: true },
    profileImageUrl: { type: String },
    email: { type: String },
    fcmTokens: [{ type: String }],
    aadhaar: { type: String },
    PAN: {type: String },
    ceilingAchiever: { type: Boolean, required: true, default: false },
    caCount: { type: Number, required :true, default :0},
    caTotal: { type: Number, required :true, default :0},
    orgId: { type: String, required: true },
    parentId: { type: String },
    packageId: { type: Schema.Types.ObjectId },
    packageName: { type: String },
    PV: { type: Number, default: 0 },
    walletBalance: { type: Number, default: 0 },
    promotionWalletBalance: { type: Number, default: 0 },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now },
});

// Update the `updatedAt` field before saving the document

userSchema.pre<IUser>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const USER: Model<IUser> = model<IUser>('cln_users', userSchema);

export default USER;