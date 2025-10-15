import { Model, Schema, model } from 'mongoose';
import { IAdmin } from './admin-Auth-model';

const adminSchema: Schema = new Schema<IAdmin>({

    documentStatus: { type: String, required: true },
    adminUserName: { type: String, required: true },
    adminUserType: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }

});

// Update the `updatedAt` field before saving the document

adminSchema.pre<IAdmin>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const ADMIN: Model<IAdmin> = model<IAdmin>('cln_admin', adminSchema);

export default ADMIN;