import { Model, Schema, model } from 'mongoose';
import { IAdView } from './ad-view-model';

const adViewSchema: Schema = new Schema<IAdView>({
    documentStatus: { type: Boolean, required: true, default: true },
    adId: { type: Schema.Types.ObjectId, required: true },
    userId: { type: Schema.Types.ObjectId, required: true },
    dateViewed: { type: Date, required: true },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document

adViewSchema.pre<IAdView>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const AD_VIEWS: Model<IAdView> = model<IAdView>('cln_adviews', adViewSchema);
export default AD_VIEWS;