import { Types } from 'mongoose';
import { OrderStatus, PaymentMode, PaymentStatus } from '../../frameworks/database/mongodb/models/order/order-model';

class OrderEntity {
  public _id: Types.ObjectId;
  public documentStatus: boolean;
  public orderId: string
  public paymentId: string
  public dateOrdered: Date | null;
  public productDetails: {
    productName: string;
    mrp: number;
    sellingPrice: number;
    discountPercentage: number;
    purchasedQuantity: number;
    images: Array<string>;

  }[];
  public subTotal: number;
  public grandTotal: number;
  public discountPercentage: number;
  public discountAmount: number;
  public taxAmount: number;
  public taxPercentage: number;
  public userId: Types.ObjectId;
  public orderStatus: OrderStatus;
  public paymentStatus: PaymentStatus;
  public paymentMode: PaymentMode;
  public deliveryAddress: {
    fullName: string;
    address: string;
    city: string;
    state: string;
    zipcode: string;
    countryCode: string,
    phone: string
  }; // Use inline object definition here
  public dateOrderAccepted: Date | null;
  public dateOrderPacked: Date | null;
  public dateOrderDispatched: Date | null;
  public dateOrderDelivered: Date | null;
  public dateOrderReturned: Date | null;
  public dateOrderCancelled: Date | null;
  public promocode: string | null;
  public currency: string;
  public promoDiscounts: number;
  public createdUser: Types.ObjectId | null;
  public createdAt: Date | null;
  public updatedUser: Types.ObjectId | null;
  public updatedAt: Date | null;
  public deviceType: string

  constructor(
    _id: Types.ObjectId,
    documentStatus: boolean,
    orderId:string,
    paymentId: string,
    dateOrdered: Date | null,
    productDetails: {
      productName: string;
      mrp: number;
      sellingPrice: number;
      discountPercentage: number;
      purchasedQuantity: number;
      images: Array<string>
    }[],
    subTotal: number,
    grandTotal: number,
    discountPercentage: number,
    discountAmount: number,
    taxAmount: number,
    taxPercentage: number,
    userId: Types.ObjectId,
    orderStatus: OrderStatus,
    paymentStatus: PaymentStatus,
    paymentMode: PaymentMode,
    deliveryAddress: {
      fullName: string;
      address: string;
      city: string;
      state: string;
      zipcode: string;
      countryCode: string;
      phone: string;
    },
    dateOrderAccepted: Date | null,
    dateOrderPacked: Date | null,
    dateOrderDispatched: Date | null,
    dateOrderDelivered: Date | null,
    dateOrderReturned: Date | null,
    dateOrderCancelled: Date | null,
    promocode: string,
    currency: string,
    promoDiscounts: number,
    createdUser: Types.ObjectId | null,
    createdAt: Date | null,
    updatedUser: Types.ObjectId | null,
    updatedAt: Date | null,
    deviceType: string
  ) {
    this._id = _id;
    this.documentStatus = documentStatus;
    this.orderId = orderId;
    this.paymentId = paymentId;
    this.dateOrdered = dateOrdered;
    this.productDetails = productDetails;
    this.subTotal = subTotal;
    this.grandTotal = grandTotal;
    this.discountPercentage = discountPercentage;
    this.discountAmount = discountAmount;
    this.taxAmount = taxAmount;
    this.taxPercentage = taxPercentage;
    this.userId = userId;
    this.orderStatus = orderStatus;
    this.paymentStatus = paymentStatus;
    this.paymentMode = paymentMode;
    this.deliveryAddress = deliveryAddress; 
    this.dateOrderAccepted = dateOrderAccepted;
    this.dateOrderPacked = dateOrderPacked;
    this.dateOrderDispatched = dateOrderDispatched;
    this.dateOrderDelivered = dateOrderDelivered;
    this.dateOrderReturned = dateOrderReturned;
    this.dateOrderCancelled = dateOrderCancelled;
    this.promocode = promocode;
    this.currency = currency;
    this.promoDiscounts = promoDiscounts;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
    this.deviceType = deviceType;
  }
}

export default OrderEntity;
