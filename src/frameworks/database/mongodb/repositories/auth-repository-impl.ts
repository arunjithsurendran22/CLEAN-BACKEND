import { Types } from "mongoose";
import USER from "../models/user/user";
import { IUser } from '../models/user/user-model';

const authRepositoryImpl = () => {

    /**
     * Find user by country code and phone number
     * @param {string} countryCode 
     * @param {string} mobileNumber 
     * @returns 
     */
    const findUser = async (countryCode: string, mobileNumber: string) => {
        let query = {
            countryCode: countryCode,
            mobileNumber: mobileNumber,
            documentStatus: true
        }
        const userData = await USER.findOne(query);
        return userData
    };

    /**
     * Create new user
     * @param {IUser} userEntity 
     */
    const addUser = async (userEntity: IUser) => {
        userEntity._id = new Types.ObjectId()
        const newUser = await new USER(userEntity).save();
        console.log(newUser)
        return newUser;
    }

    /**
     * Update fcm token array: add new token
     * @param {string} fcmToken 
     * @param {string} userId 
     * @returns 
     */
    const updateFcmToken = async (fcmToken: string, userId: string) => {
        await USER.findByIdAndUpdate(userId, { $addToSet: { fcmTokens: fcmToken } })
    }

    /**
     * Get user details by org id
     * @param { string } orgId 
     * @returns 
     */
    const getUserByOrgId = async (orgId: string) => {
        return await USER.findOne({orgId});
    }

    return {
        findUser,
        addUser,
        updateFcmToken,
        getUserByOrgId
    };
};

export default authRepositoryImpl;