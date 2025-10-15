import { Schema, model, Model,  } from 'mongoose';
import { IChats } from './chats-model';

// Define the schema
const chatSchema = new Schema<IChats>({
  documentStatus: { type: Boolean, required: true, default: true },
  ticketId: { type: String, required: true },
  senderId: { type: Schema.Types.ObjectId, default: null },
  receiverId: { type: Schema.Types.ObjectId, default: null },
  senderType: { type: String, required: true },
  receiverType: { type: String, required: true },
  message: { type: String, required: true },
  dateSent: { type: Date, default: null },
  createdUser: { type: Schema.Types.ObjectId, default: null },
  updatedUser: { type: Schema.Types.ObjectId, default: null },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update the `updatedAt` field before saving the document
chatSchema.pre<IChats>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create the model
const CHATS: Model<IChats> = model<IChats>('cln_chats', chatSchema);

export default CHATS;
