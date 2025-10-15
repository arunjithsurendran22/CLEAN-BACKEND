import { Model, Schema, model } from 'mongoose';
import { IBankAccounts} from './bank-account.model';

const bankAccountSchema: Schema = new Schema<IBankAccounts>({
    documentStatus: { type: Boolean, required: true, default: true },
    userId: { type: Schema.Types.ObjectId, required: true},
    bankName: { type: String, required: true },
    branchName: { type: String, required: true },
    accountHolder: { type: String, required: true },
    bankIFSC: { type: String, required: true },
    accountNumber: { type: String, required :true },
    contactId: { type: String },
    fundAccountId: { type: String },
    primary: { type: Boolean, default: false },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document

bankAccountSchema.pre<IBankAccounts>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const BANK_ACCOUNT: Model<IBankAccounts> = model<IBankAccounts>('cln_bank_accounts', bankAccountSchema);
export default BANK_ACCOUNT;