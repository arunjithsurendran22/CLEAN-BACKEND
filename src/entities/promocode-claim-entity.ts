import { Types } from 'mongoose';

export class PromocodeClaimEntity {
  _id: Types.ObjectId;
  documentStatus: boolean;
  promocodeId: Types.ObjectId | null;
  promocode: string;
  claimedUserId: Types.ObjectId | null;
  claimedDate: Date | null;
  claimedFor: string
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;

  constructor(
    _id: Types.ObjectId,
    documentStatus: boolean,
    promocodeId: Types.ObjectId | null,
    promocode: string,
    claimedUserId: Types.ObjectId | null,
    claimedDate: Date | null,
    claimedFor: string,
    createdUser: Types.ObjectId | null,
    createdAt: Date | null,
    updatedUser: Types.ObjectId | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.promocodeId = promocodeId;
    this.promocode = promocode;
    this.claimedUserId = claimedUserId;
    this.claimedDate = claimedDate;
    this.claimedFor = claimedFor;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default PromocodeClaimEntity;
