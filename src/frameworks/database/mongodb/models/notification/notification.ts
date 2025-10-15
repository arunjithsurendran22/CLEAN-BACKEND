import { Schema, model, Model,  } from 'mongoose';
import { INotification } from './notification-model';


// Define the schema
const notificationSchema = new Schema<INotification>({
  recipient: { type: Schema.Types.ObjectId, default: null },
  title: { type: String, required: true },
  description: { type: String, required: true },
  orderId: { type: String },
  icon: { type: String, default: '', enum: ['offer', 'order', 'wallet', ''], },
  viewStatus: { type: Boolean, required: true, default: false },
  documentStatus: { type: Boolean, required: true, default: true },
  createdUser: { type: Schema.Types.ObjectId, default: null },
  updatedUser: { type: Schema.Types.ObjectId, default: null },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update the `updatedAt` field before saving the document
notificationSchema.pre<INotification>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create the model
const NOTIFICATION: Model<INotification> = model<INotification>('cln_Notification', notificationSchema);

export default NOTIFICATION;
