import { Model, Schema, model } from 'mongoose';
import { IWallet, Source, TransactionType } from './wallet-model';

const walletSchema: Schema = new Schema<IWallet>({
    documentStatus: { type: Boolean, required: true, default: true },
    transactionDate: { type: Date, required: true },
    transactionType: { type: String, required: true, enum: TransactionType },
    source: { type: String, required: true, enum: Source },
    userId: { type: Schema.Types.ObjectId, required: true, ref: 'cln_users' },
    narration: { type: String, required :true },
    amount: { type: Number, required :true },
    receipt: { type :String },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document

walletSchema.pre<IWallet>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const WALLET: Model<IWallet> = model<IWallet>('cln_wallets', walletSchema);
export default WALLET;