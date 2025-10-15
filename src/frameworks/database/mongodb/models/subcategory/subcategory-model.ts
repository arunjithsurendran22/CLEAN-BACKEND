import { Document, Types } from "mongoose"

export interface ISubCategory extends Document {
    _id: Types.ObjectId,
    documentStatus: boolean,
    subCategory: string,
    sortNumber: number,
    categories: Types.ObjectId[],
    sku: string,
    archived: boolean,
    categoryNames: string[],
    createdUser: Types.ObjectId | null,
    createdAt: Date | null,
    updatedUser: Types.ObjectId | null,
    updatedAt: Date | null,
}
