import { Model, Schema, model } from 'mongoose';
import { IUserNode } from './user-node-model';

const userNodeSchema: Schema = new Schema<IUserNode>({
    documentStatus: { type: Boolean, required: true, default: true },
    userId: { type: Schema.Types.ObjectId, required: true },
    orgId: { type: String, required: true },
    parentId: { type: String },
    leftmostChildId: { type: String },
    rightSiblingId: { type: String },
    PV: { type: Number, default: 0 },
    groupedPV: { type: Number, default: 0 },
    groupedDeductionForParent: { type: Number, default: 0 },
    individualIncome: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now },
});

// Update the `updatedAt` field before saving the document

userNodeSchema.pre<IUserNode>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const USER_NODE: Model<IUserNode> = model<IUserNode>('cln_user_nodes', userNodeSchema);

export default USER_NODE;