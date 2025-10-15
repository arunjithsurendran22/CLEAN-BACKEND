import { Types } from 'mongoose';

class CancellationReasonEntity {
  public _id: Types.ObjectId;
  public documentStatus: boolean;
  public reason: string;
  public createdUser: Types.ObjectId | null;
  public createdAt: Date | null;
  public updatedUser: Types.ObjectId | null;
  public updatedAt: Date | null;

  constructor(
    _id: Types.ObjectId,
    documentStatus: boolean,
    reason: string,
    createdUser: Types.ObjectId | null,
    createdAt: Date | null,
    updatedUser: Types.ObjectId | null,
    updatedAt: Date | null
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.reason = reason;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default CancellationReasonEntity;
