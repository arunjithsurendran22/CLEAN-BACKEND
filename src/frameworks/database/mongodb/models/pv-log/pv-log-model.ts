import { Types } from 'mongoose';

export interface IPVLog {
  _id: Types.ObjectId;
  documentStatus: boolean;
  userId: Types.ObjectId;
  orderId: string;
  dateCredited: Date;
  PVCredited: number;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
