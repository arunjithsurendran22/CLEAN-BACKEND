import UserEntity from "../../../entities/user-entity";

/**
 * Check user exists or not
 * @param {Object} obj 
 * @param {any} authRepository 
 * @returns {boolean}
 */
const userExists = async (obj: {
    countryCode: string,
    mobileNumber: string,
}, authRepository: any): Promise<any> => {
    //find user data
    const userData: UserEntity = await authRepository.getUserDetails(obj.countryCode, obj.mobileNumber);
    //handle function response
    if (userData && Object.keys(userData).length) {
        return true;
    } else {
        return false;
    }
};

export default userExists;