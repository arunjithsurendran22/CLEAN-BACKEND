import { Document, Types } from 'mongoose';

export interface IPromocode extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  title: string | null;
  description: string;
  promocode: string;
  tag: string;
  startDate: Date | null;
  endDate: Date | null;
  capacity: number;
  claimedCount: number;
  hasClaimLimit: boolean;
  discountPercentage: number;
  upToAmount: number;
  bannerImageUrl: string;
  homePageListing: boolean;
  archived: boolean;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
