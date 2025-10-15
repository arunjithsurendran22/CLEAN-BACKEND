class AdminEntity {
  public _id: any;
  public documentStatus: string;
  public adminUserName: string;
  public adminUserType: string;
  public email: string;
  public password: string;
  public createdUser: string | null;
  public createdAt: Date | null;
  public updatedUser: string | null;
  public updatedAt: Date | null;
  public token: string | null;

  constructor(
    _id: any,
    documentStatus: string,
    adminUserName: string,
    adminUserType: string,
    email: string,
    password: string,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
    token: string | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.adminUserName = adminUserName;
    this.adminUserType = adminUserType;
    this.email = email;
    this.password = password;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
    this.token = token;
  }
}

export default AdminEntity;
