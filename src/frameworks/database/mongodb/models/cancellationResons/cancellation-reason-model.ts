import { Document, Types } from 'mongoose';

export interface ICancellationReason extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  reason: string;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
