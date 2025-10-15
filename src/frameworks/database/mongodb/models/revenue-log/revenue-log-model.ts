import { Document, Types } from 'mongoose';

export interface IRevenueLog extends Document {
    _id: Types.ObjectId;
    userId: Types.ObjectId,
    orgId: string,
    month :number,
    year: number,
    fromDate: Date,
    toDate: Date,
    groupedPV: number, 
    groupedDeductionForParent: number,
    individualIncome: number,
    revenue: number
}