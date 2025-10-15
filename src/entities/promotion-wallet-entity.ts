class PromotionWalletEntity {
  _id: string | null;
  documentStatus: boolean;
  transactionDate: Date;
  transactionType: string;
  userId: string;
  narration: string;
  amount: number;
  split: object;
  receipt: string;
  createdUser: string | null;
  createdAt: Date | null;
  updatedUser: string | null;
  updatedAt: Date | null;

  constructor(
    _id: string | null,
    documentStatus: boolean,
    transactionDate: Date,
    transactionType: string,
    userId: string,
    narration: string,
    amount: number,
    split: object,
    receipt: string,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.transactionDate = transactionDate;
    this.transactionType = transactionType;
    this.userId = userId;
    this.narration = narration;
    this.amount = amount;
    this.split = split;
    this.receipt = receipt;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default PromotionWalletEntity;
