
export default class PVLogEntity {
  public _id: string | null;
  public documentStatus: boolean;
  public userId: string;
  public orderId: string;
  public dateCredited: Date;
  public PVCredited: number;
  public createdUser: string | null;
  public createdAt: Date | null;
  public updatedUser: string | null;
  public updatedAt: Date | null;
  constructor(
    _id: string | null,
     documentStatus: boolean,
     userId: string,
     orderId: string,
     dateCredited: Date,
     PVCredited: number,
     createdUser: string | null,
     createdAt: Date | null,
     updatedUser: string | null,
     updatedAt: Date | null,
  ){

    this._id = _id;
    this.documentStatus = documentStatus,
    this.userId = userId,
    this.orderId = orderId,
    this.dateCredited = dateCredited,
    this.PVCredited = PVCredited,
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}