class UserEntity {
  _id: string | null;
  documentStatus: boolean;
  name: string;
  countryCode: string;
  mobileNumber: string;
  email: string;
  profileImageUrl: string;
  fcmTokens: string[];
  aadhaar: string;
  PAN: string;
  ceilingAchiever: boolean;
  caCount: number;
  caTotal: number;
  orgId: string;
  parentId: string | null;
  packageId: string | null;
  packageName: string | null;
  PV: number;
  walletBalance: number;
  promotionWalletBalance: number;
  createdUser: string | null;
  createdAt: Date | null;
  updatedUser: string | null;
  updatedAt: Date | null;

  constructor(
    _id: string | null,
    documentStatus: boolean,
    name: string,
    countryCode: string,
    mobileNumber: string,
    email: string,
    profileImageUrl: string,
    fcmTokens: string[],
    aadhaar: string,
    PAN: string,
    ceilingAchiever: boolean,
    caCount: number,
    caTotal :number,
    orgId: string,
    parentId: string | null,
    packageId: string | null,
    packageName: string | null,
    PV: number,
    walletBalance: number,
    promotionWalletBalance: number,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.name = name;
    this.countryCode = countryCode;
    this.mobileNumber = mobileNumber;
    this.email = email;
    this.profileImageUrl = profileImageUrl;
    this.fcmTokens = fcmTokens;
    this.aadhaar = aadhaar;
    this.PAN = PAN;
    this.ceilingAchiever = ceilingAchiever;
    this.caCount = caCount;
    this.caTotal = caTotal;
    this.orgId = orgId;
    this.parentId = parentId;
    this.packageId = packageId;
    this.packageName = packageName;
    this.PV = PV;
    this.walletBalance = walletBalance;
    this.promotionWalletBalance = promotionWalletBalance;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default UserEntity;
