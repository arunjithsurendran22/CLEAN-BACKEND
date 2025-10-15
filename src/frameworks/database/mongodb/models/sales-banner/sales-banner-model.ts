import { Document, Types } from 'mongoose';

export interface ISalesBanner extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    tag: string;
    title: string;
    startDate: Date;
    endDate: Date;
    showCountDown: boolean;
    startingPrice: number;
    maxDiscountPercentage: number;
    categoryId: Types.ObjectId | null;
    subcategoryId: Types.ObjectId | null;
    productId: Types.ObjectId | null;
    backgroundImageUrl: string;
    sortNumber: number;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}