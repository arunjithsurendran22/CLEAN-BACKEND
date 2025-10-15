import { Document, Types } from 'mongoose';

export enum TransactionType {
    debit = 'debit',
    credit = 'credit'
}

export enum Source {
    promotion_wallet = 'promotion wallet',
    monthly_income = 'monthly income',
    wallet = 'wallet'
}

export interface IWallet extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    transactionDate: Date;
    transactionType: string;
    source: string;
    userId: Types.ObjectId;
    narration: string;
    amount: number;
    receipt: string;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}