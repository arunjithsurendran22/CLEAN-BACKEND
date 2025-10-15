import { Document, Types } from 'mongoose';

export interface IPromocodeClaim extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  promocodeId: Types.ObjectId | null;
  promocode: string;
  claimedUserId: Types.ObjectId | null;
  claimedDate: Date | null;
  claimedFor:string
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
