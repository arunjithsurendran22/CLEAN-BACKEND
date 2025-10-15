import { Document, Types } from 'mongoose';

export interface IPackage extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    packageName: string;
    benefits: Array<string>;
    MRP: number;
    sellingPrice: number;
    discountPercentage: number;
    discountAbsolute: number;
    CA: number;
    PWD: number;
    CLDAdded: number;
    CRW: number;
    sortNumber: number;
    packageDetails :string;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}