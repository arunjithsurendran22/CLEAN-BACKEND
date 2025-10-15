import { Document, Types } from 'mongoose';
export interface IAddress extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  userId: Types.ObjectId | null;
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  primary: boolean;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
