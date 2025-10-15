import { Document, Types } from "mongoose"

export interface ISettings extends Document {
    _id: Types.ObjectId,
    documentStatus: boolean,
    currentOrgId: number,
}