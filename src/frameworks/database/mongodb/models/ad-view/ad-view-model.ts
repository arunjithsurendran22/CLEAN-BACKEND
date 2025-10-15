import { Document, Types } from 'mongoose';

export interface IAdView extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    adId: Types.ObjectId;
    userId: Types.ObjectId;
    dateViewed: Date;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}