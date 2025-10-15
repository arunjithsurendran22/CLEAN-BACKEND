import { Schema, model, Model,  } from 'mongoose';
import { INewsLetter } from './news-letter-model';

// Define the schema
const newsLetterSchema = new Schema<INewsLetter>({
  documentStatus: { type: Boolean, required: true, default: true },
  email: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// Create the model
const NEWS_LETTER: Model<INewsLetter> = model<INewsLetter>('cln_newsletter', newsLetterSchema);

export default NEWS_LETTER;