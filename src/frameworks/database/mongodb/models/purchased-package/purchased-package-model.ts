import { Document, Types } from 'mongoose';

export enum PurchaseStatus {
    pending = 'pending',
    active = 'active',
    inactive = 'inactive'
}

export interface IPurchasedPackage extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    userId: Types.ObjectId;
    orgId: string;
    packageId: Types.ObjectId;
    packageName: string;
    amountPaid: number;
    orderId: string;
    paymentId: string;
    receipt: string;
    purchaseStatus: string; //pending/ active/ inactive
    purchasedAt: Date;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
    deviceType: string
}