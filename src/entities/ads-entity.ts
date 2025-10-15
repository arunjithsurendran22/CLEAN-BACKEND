class AdsEntity {
  _id: string | null;
  documentStatus: boolean;
  name: string;
  contentType: string;
  url: string;
  duration: number;
  archived: boolean;
  createdUser: string | null;
  createdAt: Date | null;
  updatedUser: string | null;
  updatedAt: Date | null;

  constructor(
    _id: string | null,
    documentStatus: boolean,
    name: string,
    contentType: string,
    url: string,
    duration: number,
    archived :boolean,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.name = name;
    this.contentType = contentType;
    this.url = url;
    this.duration = duration;
    this.archived = archived;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default AdsEntity;
