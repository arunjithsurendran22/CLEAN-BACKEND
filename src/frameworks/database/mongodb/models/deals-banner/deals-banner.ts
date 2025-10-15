import { Model, Schema, model } from 'mongoose';
import { IDealsBanner } from './deals-banner-model';

const bannerSchema: Schema = new Schema<IDealsBanner>({
    documentStatus: { type: Boolean, required: true, default: true },
    title: { type: String },
    categoryId: { type: Schema.Types.ObjectId, ref: 'cln_categories' },
    subcategoryId: { type: Schema.Types.ObjectId, ref: 'cln_subcategories' },
    productId: { type: Schema.Types.ObjectId, ref: 'cln_products' },
    bannerImageUrl: { type: String, required: true },
    sortNumber: { type: Number, required: true },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document

bannerSchema.pre<IDealsBanner>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const DEALS_BANNERS: Model<IDealsBanner> = model<IDealsBanner>('cln_deals_banners', bannerSchema);
export default DEALS_BANNERS;