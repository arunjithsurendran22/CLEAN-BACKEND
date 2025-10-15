class NotificationEntity {
  public _id: string | null;
  public recipient: string | null;
  public title: string;
  public description: string;
  public orderId: string | null;
  public icon: string | null;
  public viewStatus: boolean;
  public documentStatus: boolean;
  public createdUser: string | null;
  public updatedUser: string | null;
  public createdAt: Date | null;
  public updatedAt: Date | null;

  constructor(
    _id: string | null,
    recipient: string | null,
    title: string,
    description: string,
    orderId: string,
    icon: string,
    viewStatus: boolean,
    documentStatus: boolean,
    createdUser: string | null,
    updatedUser: string | null,
    createdAt: Date | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.recipient = recipient;
    this.title = title;
    this.description = description;
    this.orderId = orderId;
    this.icon = icon;
    this.viewStatus = viewStatus;
    this.documentStatus = documentStatus;
    this.createdUser = createdUser;
    this.updatedUser = updatedUser;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

export default NotificationEntity;
