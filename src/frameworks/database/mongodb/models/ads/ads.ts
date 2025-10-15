import { Model, Schema, model } from 'mongoose';
import { ContentType, IAds } from './ads-model';

const adSchema: Schema = new Schema<IAds>({
    documentStatus: { type: Boolean, required: true, default: true },
    name: { type: String, required: true},
    contentType: { type: String, required: true, enum: ContentType },
    url: { type: String, required: true },
    duration: { type: Number, required: true },
    archived: { type: Boolean, default :false},
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document

adSchema.pre<IAds>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const ADS: Model<IAds> = model<IAds>('cln_ads', adSchema);
export default ADS;