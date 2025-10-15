import { Types } from 'mongoose';

class PromocodeEntity {
  public _id: Types.ObjectId;
  public documentStatus: boolean;
  public title: string | null;
  public description: string;
  public promocode: string;
  public tag: string;
  public startDate: Date | null;
  public endDate: Date | null;
  public capacity: number;
  public claimedCount: number;
  public hasClaimLimit: boolean;
  public discountPercentage: number;
  public upToAmount: number;
  public bannerImageUrl: string;
  public homePageListing: boolean;
  public archived: boolean;
  public createdUser: Types.ObjectId | null;
  public createdAt: Date | null;
  public updatedUser: Types.ObjectId | null;
  public updatedAt: Date | null;

  constructor(
    _id: Types.ObjectId,
    documentStatus: boolean,
    title: string | null,
    description: string,
    promocode: string,
    tag: string,
    startDate: Date | null,
    endDate: Date | null,
    capacity: number,
    claimedCount: number,
    hasClaimLimit: boolean,
    discountPercentage: number,
    upToAmount: number,
    bannerImageUrl: string,
    homePageListing: boolean,
    archived: boolean,
    createdUser: Types.ObjectId | null,
    createdAt: Date | null,
    updatedUser: Types.ObjectId | null,
    updatedAt: Date | null
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.title = title;
    this.description = description;
    this.promocode = promocode;
    this.tag = tag;
    this.startDate = startDate;
    this.endDate = endDate;
    this.capacity = capacity;
    this.claimedCount = claimedCount;
    this.hasClaimLimit = hasClaimLimit;
    this.discountPercentage = discountPercentage;
    this.upToAmount = upToAmount;
    this.bannerImageUrl = bannerImageUrl;
    this.homePageListing = homePageListing;
    this.archived = archived;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default PromocodeEntity;
