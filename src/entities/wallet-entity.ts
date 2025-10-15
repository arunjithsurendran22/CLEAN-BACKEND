class WalletEntity {
    _id: string | null;
    documentStatus: boolean;
    transactionDate: Date;
    transactionType: string;
    source: string;
    userId: string;
    narration: string;
    amount: number;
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
      source: string,
      userId: string,
      narration: string,
      amount: number,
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
      this.source = source;
      this.userId = userId;
      this.narration = narration;
      this.amount = amount;
      this.receipt = receipt;
      this.createdUser = createdUser;
      this.createdAt = createdAt;
      this.updatedUser = updatedUser;
      this.updatedAt = updatedAt;
    }
  }
  
  export default WalletEntity;
  