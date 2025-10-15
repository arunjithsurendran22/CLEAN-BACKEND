export default class UserNodeEntity {
  _id: string | null;
  documentStatus: boolean;
  userId: string;
  orgId: string;
  parentId: string | null;
  leftmostChildId: string | null;
  rightSiblingId: string | null;
  PV: number;
  groupedPV: number;
  groupedDeductionForParent: number;
  individualIncome: number;
  revenue: number;
  createdUser: string | null;
  createdAt: Date | null;
  updatedUser: string | null;
  updatedAt: Date | null;

  constructor(
    _id: string | null,
    documentStatus: boolean,
    userId: string,
    orgId: string,
    parentId: string | null,
    leftmostChildId: string | null,
    rightSiblingId: string | null,
    PV: number,
    groupedPV: number,
    groupedDeductionForParent: number,
    individualIncome: number,
    revenue: number,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.userId = userId;
    this.orgId = orgId;
    this.parentId = parentId;
    this.leftmostChildId = leftmostChildId;
    this.rightSiblingId = rightSiblingId;
    this.PV = PV;
    this.groupedPV = groupedPV;
    this.groupedDeductionForParent = groupedDeductionForParent;
    this.individualIncome = individualIncome;
    this.revenue = revenue;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}
