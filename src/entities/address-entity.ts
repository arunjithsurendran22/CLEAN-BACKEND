class AddressEntity {
  public _id: string| null;
  public documentStatus: boolean;
  public userId: string | null;
  public fullName: string;
  public email: string;
  public countryCode: string;
  public phone: string;
  public address: string;
  public city: string;
  public state: string;
  public zipcode: string;
  public primary: boolean;
  public createdUser: string | null;
  public createdAt: Date | null;
  public updatedUser: string | null;
  public updatedAt: Date | null;

  constructor(
    _id: string| null,
    documentStatus: boolean,
    userId: string | null,
    fullName: string,
    email: string,
    countryCode: string,
    phone: string,
    address: string,
    city: string,
    state: string,
    zipcode: string,
    primary: boolean,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.userId = userId;
    this.fullName = fullName;
    this.email = email;
    this.countryCode = countryCode;
    this.phone = phone;
    this.address = address;
    this.city = city;
    this.state = state;
    this.zipcode = zipcode;
    this.primary = primary;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default AddressEntity;
