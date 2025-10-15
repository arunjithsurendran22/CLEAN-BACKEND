class PurchasedPackageEntity {
  _id: string | null;
  documentStatus: boolean;
  userId: string;
  orgId: string;
  packageId: string;
  packageName: string;
  amountPaid: number;
  orderId: string;
  paymentId: string;
  receipt: string;
  purchaseStatus: string; // pending/ active/ inactive
  purchasedAt: Date;
  createdUser: string | null;
  createdAt: Date | null;
  updatedUser: string | null;
  updatedAt: Date | null;
  deviceType: String;

  constructor(
    _id: string | null,
    documentStatus: boolean,
    userId: string,
    orgId: string,
    packageId: string,
    packageName: string,
    amountPaid: number,
    orderId: string,
    paymentId: string,
    receipt: string,
    purchaseStatus: string,
    purchasedAt: Date,
    createdUser: string | null = null,
    createdAt: Date | null = null,
    updatedUser: string | null = null,
    updatedAt: Date | null = null,
    deviceType: string
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.userId = userId;
    this.orgId = orgId;
    this.packageId = packageId;
    this.packageName = packageName;
    this.amountPaid = amountPaid;
    this.orderId = orderId;
    this.paymentId = paymentId;
    this.receipt = receipt;
    this.purchaseStatus = purchaseStatus;
    this.purchasedAt = purchasedAt;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
    this.deviceType = deviceType;
  }
}

export default PurchasedPackageEntity;
