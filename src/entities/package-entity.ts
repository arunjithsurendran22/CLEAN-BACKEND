class PackageEntity {
  _id: string | null;
  documentStatus: boolean;
  packageName: string;
  benefits: Array<string>;
  MRP: number;
  sellingPrice: number;
  discountPercentage: number;
  discountAbsolute: number;
  CA: number;
  PWD: number;
  CLDAdded: number;
  CRW: number;
  sortNumber: number;
  packageDetails: string;
  createdUser: string | null;
  createdAt: Date | null;
  updatedUser: string | null;
  updatedAt: Date | null;

  constructor(
    _id: string | null,
    documentStatus: boolean,
    packageName: string,
    benefits: Array<string>,
    MRP: number,
    sellingPrice: number,
    discountPercentage: number,
    discountAbsolute: number,
    CA: number,
    PWD: number,
    CLDAdded: number,
    CRW: number,
    sortNumber: number,
    packageDetails: string,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.packageName = packageName;
    this.benefits = benefits;
    this.MRP = MRP;
    this.sellingPrice = sellingPrice;
    this.discountPercentage = discountPercentage;
    this.discountAbsolute = discountAbsolute;
    this.CA = CA;
    this.PWD = PWD;
    this.CLDAdded = CLDAdded;
    this.CRW = CRW;
    this.sortNumber = sortNumber;
    this.packageDetails = packageDetails;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default PackageEntity;
