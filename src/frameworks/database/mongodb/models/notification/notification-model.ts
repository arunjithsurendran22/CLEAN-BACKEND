import { Document, Types } from 'mongoose';

export interface INotification extends Document {
  _id: Types.ObjectId;
  recipient: Types.ObjectId | null;
  title: string;
  description: string;
  orderId: string | null;
  icon: string;
  viewStatus: boolean;
  documentStatus: boolean;
  createdUser: Types.ObjectId | null;
  updatedUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}
