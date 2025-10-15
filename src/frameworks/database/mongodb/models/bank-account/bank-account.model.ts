import { Document, Types } from 'mongoose';


export interface IBankAccounts extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    userId: Types.ObjectId;
    bankName: string;
    branchName: string;
    accountHolder: string;
    bankIFSC: string;
    accountNumber: string;
    contactId: string | null;
    fundAccountId :string | null;
    primary: boolean;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}