import { Types } from "mongoose";

class ProductEntity {
  public _id: Types.ObjectId;
  public documentStatus: boolean;
  public productName: string;
  public mrp: number;
  public sellingPrice: number;
  public discountPercentage: number;
  public description: string;
  public unit: string;
  public unitQuantity: string;
  public availableStockQuantity: number;
  public rating: number;
  public ratingCount: number;
  public reviewCount: number;
  public freeDeliveryAvailable: boolean;
  public productStatus: 'active' | 'inactive'; // Enum values
  public categories: Types.ObjectId[]; // Array of ObjectId
  public subcategories: Types.ObjectId[]; // Array of ObjectId
  public images: string[]; // Array of strings for image URLs
  public sku: string;
  public stockAvailable: boolean;
  public categoryNames: string[]; // Array of ObjectId
  public subcategoryNames: string[]; // Array of ObjectId
  public createdUser: Types.ObjectId | null;
  public createdAt: Date | null;
  public updatedUser: Types.ObjectId | null;
  public updatedAt: Date | null;

  constructor(
    _id: Types.ObjectId,
    documentStatus: boolean,
    productName: string,
    mrp: number,
    sellingPrice: number,
    discountPercentage: number,
    description: string,
    unit: string,
    unitQuantity: string,
    availableStockQuantity: number,
    rating: number,
    ratingCount: number,
    reviewCount: number,
    freeDeliveryAvailable: boolean,
    productStatus: 'active' | 'inactive', // Enum values
    categories: Types.ObjectId[],
    subcategories: Types.ObjectId[],
    images: string[], // Add images parameter to constructor
    sku: string,
    stockAvailable: boolean,
    categoryNames: string[],
    subcategoryNames: string[],
    createdUser: Types.ObjectId | null,
    createdAt: Date | null,
    updatedUser: Types.ObjectId | null,
    updatedAt: Date | null,
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.productName = productName;
    this.mrp = mrp;
    this.sellingPrice = sellingPrice;
    this.discountPercentage = discountPercentage;
    this.description = description;
    this.unit = unit;
    this.unitQuantity = unitQuantity;
    this.availableStockQuantity = availableStockQuantity;
    this.rating = rating;
    this.ratingCount = ratingCount;
    this.reviewCount = reviewCount;
    this.freeDeliveryAvailable = freeDeliveryAvailable;
    this.productStatus = productStatus;
    this.categories = categories;
    this.subcategories = subcategories;
    this.images = images; // Initialize images property
    this.sku = sku,
    this.stockAvailable = stockAvailable,
    this.categoryNames = categoryNames,
    this.subcategoryNames = subcategoryNames,
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}

export default ProductEntity;
