import { Model, Schema, model } from 'mongoose';
import { ISalesBanner } from './sales-banner-model';

const salesBannerSchema: Schema = new Schema<ISalesBanner>({
    documentStatus: { type: Boolean, required: true, default: true },
    tag: { type: String, required: true },
    title: { type: String, required: true },
    startDate: { type: Date },
    endDate: { type: Date },
    showCountDown: { type: Boolean, default: false },
    startingPrice: { type: Number },
    maxDiscountPercentage: { type: Number },
    categoryId: { type: Schema.Types.ObjectId, ref: 'cln_categories' },
    subcategoryId: { type: Schema.Types.ObjectId, ref: 'cln_subcategories' },
    productId: { type: Schema.Types.ObjectId, ref: 'cln_products' },
    backgroundImageUrl: { type: String, required: true },
    sortNumber: { type: Number, required: true },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document

salesBannerSchema.pre<ISalesBanner>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const SALES_BANNERS: Model<ISalesBanner> = model<ISalesBanner>('cln_sales_banners', salesBannerSchema);
export default SALES_BANNERS;