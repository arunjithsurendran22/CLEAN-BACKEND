import { Model, Schema, model } from 'mongoose';
import { IPVLog } from './pv-log-model';

const pvLogSchema: Schema = new Schema<IPVLog>({
    documentStatus: { type: Boolean, required: true, default: true },
    userId: { type: Schema.Types.ObjectId, required: true },
    orderId: { type: String, required: true },
    dateCredited: { type: Date, required: true },
    PVCredited: { type: Number, required: true },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document

pvLogSchema.pre<IPVLog>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const PVLOG: Model<IPVLog> = model<IPVLog>('cln_pvlogs', pvLogSchema);
export default PVLOG;