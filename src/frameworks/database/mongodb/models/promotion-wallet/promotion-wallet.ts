import { Model, Schema, model } from 'mongoose';
import { TransactionType, Split, IPromotionWallet } from './promotion-wallet-model';

const splitSchema: Schema = new Schema<Split>(
    {
        pwd: { type: Number },
        CLDAddon: { type: Number },
        CACount: { type: Number }
    }
)

const promotionWalletSchema: Schema = new Schema<IPromotionWallet>({
    documentStatus: { type: Boolean, required: true, default: true },
    transactionDate: { type: Date, required: true },
    transactionType: { type: String, required: true, enum: TransactionType },
    userId: { type: Schema.Types.ObjectId, required: true },
    narration: { type: String, required :true },
    amount: { type: Number, required :true },
    split: { type: splitSchema },
    receipt: { type :String },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document

promotionWalletSchema.pre<IPromotionWallet>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const PROMOTION_WALLET: Model<IPromotionWallet> = model<IPromotionWallet>('cln_promotion_wallets', promotionWalletSchema);
export default PROMOTION_WALLET;