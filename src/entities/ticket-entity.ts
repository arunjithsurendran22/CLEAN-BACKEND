class TicketEntity {
  _id: string | null;
  ticketCategoryId: string | null | null;
  ticketCategory: string;
  documentStatus: boolean;
  createdUser: string | null;
  updatedUser: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
  userId: string | null;

  constructor(
    _id: string | null,
    ticketCategoryId: string | null,
    ticketCategory: string,
    documentStatus: boolean,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
    userId: string | null,
  ) {
    this._id = _id;
    this.ticketCategoryId = ticketCategoryId;
    this.ticketCategory = ticketCategory;
    this.documentStatus = documentStatus;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
    this.userId = userId;
  }
}

export default TicketEntity;
