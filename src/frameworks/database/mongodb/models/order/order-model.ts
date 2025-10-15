import { Document, Types } from 'mongoose';
import { IAddress } from '../address/address-model';
import { IProductDetail } from '../productDetails/productDetails-model';

export enum OrderStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  PACKED = 'packed',
  DISPATCHED = 'dispatched',
  DELIVERED = 'delivered',
  RETURNED = 'returned',
  CANCELLED = 'cancelled',
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum PaymentMode {
  CREDIT_CARD = 'credit_card',
  DEBIT_CARD = 'debit_card',
  PAYPAL = 'paypal',
  BANK_TRANSFER = 'bank_transfer',
  WALLET = 'wallet',
  ONLINE = 'online'
}

// Custom type for an array of ObjectId
export type ObjectIdArray = Types.ObjectId[];

export interface IOrder extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  orderId: string;
  paymentId: string;
  dateOrdered: Date | null;
  productDetails: Types.Array<IProductDetail>;
  subTotal: number;
  grandTotal: number;
  discountPercentage: number;
  discountAmount: number;
  taxAmount: number;
  taxPercentage: number;
  userId: Types.ObjectId;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMode: PaymentMode;
  deliveryAddress: IAddress;
  dateOrderAccepted: Date | null;
  dateOrderPacked: Date | null;
  dateOrderDispatched: Date | null;
  dateOrderDelivered: Date | null;
  dateOrderReturned: Date | null;
  dateOrderCancelled: Date | null;
  promocode:string;
  currency: string;
  promoDiscounts: number;
  cancellationReason: string;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
  deviceType: string;
}
