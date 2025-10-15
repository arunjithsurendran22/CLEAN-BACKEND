import { Model, Schema, model } from 'mongoose';
import { ISettings } from './settings-model';

const settingsSchema: Schema = new Schema<ISettings>({
  documentStatus: { type: Boolean, required: true, default: true },
  currentOrgId: { type: Number, required: true },
});


const SETTINGS: Model<ISettings> = model<ISettings>('cln_settings', settingsSchema);

export default SETTINGS;