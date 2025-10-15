import { Document, Types } from 'mongoose';

export interface IUser extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  name: string;
  countryCode: string;
  mobileNumber: string;
  email: string;
  profileImageUrl: string;
  fcmTokens: string[];
  aadhaar: string;
  PAN: string;
  ceilingAchiever: boolean,
  caCount: number;
  caTotal: number;
  orgId: string;
  parentId: string | null;
  packageId: Types.ObjectId | null;
  packageName: string | null;
  PV: number;
  walletBalance: number;
  promotionWalletBalance: number;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
