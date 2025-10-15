import { Model, Schema, model } from 'mongoose';
import { ICategory } from './category-model';

const categorySchema: Schema = new Schema<ICategory>({
  documentStatus: { type: Boolean, required: true, default: true },
  categoryName: { type: String },
  sortNumber: { type: Number, required: true },
  categoryIcon: { type: String, required: false },
  sku: { type: String, required: false, default: "" },
  archived: { type: Boolean, required: false, default: false },
  createdUser: { type: Schema.Types.ObjectId },
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId },
  updatedAt: { type: Date, default: Date.now },
});

// Update the `updatedAt` field before saving the document

categorySchema.pre<ICategory>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

const CATEGORY: Model<ICategory> = model<ICategory>('cln_categories', categorySchema);

export default CATEGORY;
