import { Model, Schema, model } from 'mongoose';
import { ICancellationReason } from './cancellation-reason-model';

const cancellationReasonSchema: Schema<ICancellationReason> = new Schema<ICancellationReason>({
  documentStatus: { type: Boolean, required: true, default: true },
  reason: { type: String, required: true },
  createdUser: { type: Schema.Types.ObjectId},
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId },
  updatedAt: { type: Date, default: null },
});

// Update `updatedAt` field before saving
cancellationReasonSchema.pre<ICancellationReason>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the model
const CANCELLATION_REASON: Model<ICancellationReason> = model<ICancellationReason>('cln_CancellationReason', cancellationReasonSchema);

export default CANCELLATION_REASON;
