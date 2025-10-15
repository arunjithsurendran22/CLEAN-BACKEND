import { Model, Schema, model } from 'mongoose';
import { IOrder, OrderStatus, PaymentMode, PaymentStatus } from './order-model';

// Define the schema for the delivery address
const deliveryAddressSchema: Schema = new Schema(
  {
    fullName: {type: String},
    address: { type: String, required: false },
    city: { type: String, required: false },
    state: { type: String, required: false },
    zipcode: { type: String, required: false },
    countryCode: {type: String},
    phone: {type: String}
  },
  { _id: false },
); // _id: false ensures no separate _id for this subdocument

const productDetailSchema: Schema = new Schema({
  productName: { type: String, required: true },
  mrp: { type: Number, required: true },
  sellingPrice: { type: Number, required: true },
  discountPercentage: { type: Number, required: true },
  purchasedQuantity: { type: Number, required: true },
  images: { type: [String], required: true }
});

const orderSchema: Schema<IOrder> = new Schema<IOrder>({
  documentStatus: { type: Boolean, required: true, default: true },
  orderId: { type: String, required: false },
  paymentId: { type: String, required: false },
  dateOrdered: { type: Date, default: null },
  productDetails: [productDetailSchema],
  subTotal: { type: Number, required: true },
  grandTotal: { type: Number, required: true },
  discountPercentage: { type: Number, required: true },
  discountAmount: { type: Number, required: true },
  taxAmount: { type: Number, required: true, default: 0 },
  taxPercentage: { type: Number, required: true, default: 0},
  userId: { type: Schema.Types.ObjectId, required: true, ref: 'cln_users' },
  orderStatus: { type: String, enum: Object.values(OrderStatus), required: true },
  paymentStatus: { type: String, enum: Object.values(PaymentStatus), required: true },
  paymentMode: { type: String, enum: Object.values(PaymentMode), required: true },
  deliveryAddress: { type: deliveryAddressSchema, required: false }, // Use the nested schema
  dateOrderAccepted: { type: Date, default: null },
  dateOrderPacked: { type: Date, default: null },
  dateOrderDispatched: { type: Date, default: null },
  dateOrderDelivered: { type: Date, default: null },
  dateOrderReturned: { type: Date, default: null },
  dateOrderCancelled: { type: Date, default: null },
  promocode:{ type: String, default: null },
  currency: { type: String, required: true },
  promoDiscounts: { type: Number, required: false },
  cancellationReason: { type: String, required: false },
  createdUser: { type: Schema.Types.ObjectId, default: null },
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId, default: null },
  updatedAt: { type: Date },
  deviceType: {type: String, default: ''}
});

// Update `updatedAt` field before saving
orderSchema.pre<IOrder>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the model
const ORDER: Model<IOrder> = model<IOrder>('cln_Orders', orderSchema);

export default ORDER;
