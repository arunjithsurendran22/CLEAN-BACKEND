class TicketCategoryEntity {
  _id: string | null;
  categoryName: string;
  documentStatus: boolean;
  createdUser: string | null;
  createdAt: Date;
  updatedUser: string | null;
  updatedAt: Date;

  constructor(
    _id: string,
    categoryName: string,
    documentStatus: boolean,
    createdUser: string | null,
    createdAt: Date,
    updatedUser: string | null,
    updatedAt: Date,
  ) {
    this._id = _id;
    this.categoryName = categoryName;
    this.documentStatus = documentStatus;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default TicketCategoryEntity;
