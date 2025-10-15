import { Model, Schema, model } from 'mongoose';
import { IAddress } from './address-model';

const addressSchema: Schema<IAddress> = new Schema<IAddress>({
  documentStatus: { type: Boolean, required: true, default: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  countryCode: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipcode: { type: String, required: true },
  primary: {type: Boolean, default: false },
  createdUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  updatedAt: { type: Date, default: null },
});

// Update `updatedAt` field before saving
addressSchema.pre<IAddress>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the model
const ADDRESS: Model<IAddress> = model<IAddress>('cln_Address', addressSchema);

export default ADDRESS;
