import { Document, Types } from 'mongoose';

export interface IBanner extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    title: string;
    categoryId: Types.ObjectId | null;
    subcategoryId: Types.ObjectId | null;
    productId: Types.ObjectId | null;
    bannerImageUrl: string;
    sortNumber: number;
    archived: boolean;
    description: string;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}