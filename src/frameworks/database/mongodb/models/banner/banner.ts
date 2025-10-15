import { Model, Schema, model } from 'mongoose';
import { IBanner } from './banner-model';

const bannerSchema: Schema = new Schema<IBanner>({
    documentStatus: { type: Boolean, required: true, default: true },
    title: { type: String },
    categoryId: { type: Schema.Types.ObjectId, ref: 'cln_categories' },
    subcategoryId: { type: Schema.Types.ObjectId, ref: 'cln_subcategories' },
    productId: { type: Schema.Types.ObjectId, ref: 'cln_products' },
    bannerImageUrl: { type: String, required: true },
    sortNumber: { type: Number, required: true },
    archived: { type: Boolean, default : false},
    description: {type: String, default: ""},
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document

bannerSchema.pre<IBanner>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const BANNERS: Model<IBanner> = model<IBanner>('cln_banners', bannerSchema);
export default BANNERS;