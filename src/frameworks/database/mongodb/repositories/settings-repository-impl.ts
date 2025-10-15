import SETTINGS from "../models/settings/settings";
import { ISettings } from "../models/settings/settings-model";

const settingsRepositoryImpl = () => {
    /**
     * Update Settings 
     * @returns 
     */
    const findOneAndUpdate = async (): Promise<ISettings | null> => {
        return await SETTINGS.findOneAndUpdate({}, { $inc: { currentOrgId: 1 } })
    }

    return {
        findOneAndUpdate
    }
}

export default settingsRepositoryImpl