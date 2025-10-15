import { Types } from "mongoose"; // Assuming you're using mongoose for ObjectId

export interface ICartSnapshot {
    _id: Types.ObjectId | null;
    documentStatus: boolean;
    userId: Types.ObjectId ;
    subTotal: number;
    aramsolDiscountAbsolute: number;
    aramsoleDiscountPercentage: number;
    promocodeApplied: string;
    promocodeDiscountAbsolute: number;
    promocodeDiscountPercentage: number;
    taxIncludedAbsolute: number;
    taxIncludedPercentage: number;
    grandTotal: number;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}
