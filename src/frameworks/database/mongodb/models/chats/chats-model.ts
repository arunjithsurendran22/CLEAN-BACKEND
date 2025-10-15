import { Document, Types } from 'mongoose';

export interface IChats extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  ticketId: string
  senderId: Types.ObjectId;
  receiverId: Types.ObjectId;
  senderType: string;
  receiverType: string;
  message: string;
  dateSent: Date;
  createdUser: Types.ObjectId | null;
  updatedUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}