import { Document, Types } from 'mongoose';

export enum ContentType {
    image = 'image',
    video = 'video'
}

export interface IAds extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    name: string;
    contentType: string;
    url: string;
    duration: number;
    archived: boolean;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}