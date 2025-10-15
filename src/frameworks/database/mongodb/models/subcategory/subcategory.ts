import { Model, Schema, model } from 'mongoose';
import { ISubCategory } from './subcategory-model';

const subCategorySchema: Schema = new Schema<ISubCategory>({
  documentStatus: { type: Boolean, required: true, default: true },
  subCategory: { type: String, required: true },
  sortNumber: { type: Number },
  categories: [{type :Schema.Types.ObjectId}],
  sku: {type: String, default: ""},
  archived: {type: Boolean, default: false},
  categoryNames: [{type: String}],
  createdUser: { type: Schema.Types.ObjectId },
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId },
  updatedAt: { type: Date },
});

subCategorySchema.pre<ISubCategory>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

const SUBCATEGORY: Model<ISubCategory> = model<ISubCategory>('cln_subcategories', subCategorySchema);

export default SUBCATEGORY;
