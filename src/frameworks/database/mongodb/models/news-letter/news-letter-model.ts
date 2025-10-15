import { Document, Types } from 'mongoose';

export interface INewsLetter extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    email: string;
    createdAt: Date | null;
}