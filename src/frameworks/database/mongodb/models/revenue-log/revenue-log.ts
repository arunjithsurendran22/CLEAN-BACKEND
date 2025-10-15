import { Model, Schema, model } from 'mongoose';
import { IRevenueLog } from './revenue-log-model';

const revenueLogSchema: Schema = new Schema<IRevenueLog>({
    userId: { type: Schema.Types.ObjectId, required: true },
    orgId: { type: String, required: true },
    month: { type: Number },
    year: { type: Number },
    fromDate: { type: Date },
    toDate: { type: Date },
    groupedPV: { type: Number },
    groupedDeductionForParent: { type: Number },
    individualIncome: { type: Number },
    revenue: { type: Number }
});

// Update the `updatedAt` field before saving the document


const REVENUE_LOG: Model<IRevenueLog> = model<IRevenueLog>('cln_revenue_log', revenueLogSchema);
export default REVENUE_LOG;