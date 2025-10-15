class AdViewEntity {
  _id: string | null;
  documentStatus: boolean;
  adId: string;
  userId: string;
  dateViewed: Date;
  createdUser: string | null;
  createdAt: Date | null;
  updatedUser: string | null;
  updatedAt: Date | null;

  constructor(
    _id: string | null,
    documentStatus: boolean,
    adId: string,
    userId: string,
    dateViewed: Date,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.adId = adId;
    this.userId = userId;
    this.dateViewed = dateViewed;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default AdViewEntity;
