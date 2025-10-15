import { Document, Types } from 'mongoose';

export interface IUserNode extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  userId: Types.ObjectId;
  orgId: string;
  parentId: string | null;
  leftmostChildId: string | null;
  rightSiblingId: string | null;
  PV: number,
  groupedPV: number,
  groupedDeductionForParent: number,
  individualIncome: number,
  revenue: number,
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
