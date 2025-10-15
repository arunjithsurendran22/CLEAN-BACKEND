import { Document, Types } from 'mongoose';

export enum TransactionType {
    debit = 'debit',
    credit = 'credit'
}

export interface Split extends Document {
    pwd: number,
    CLDAddon: number,
    CACount: number
}

export interface IPromotionWallet extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    transactionDate: Date;
    transactionType: string;
    userId: Types.ObjectId;
    narration: string;
    amount: number;
    split: object;
    receipt: string;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}