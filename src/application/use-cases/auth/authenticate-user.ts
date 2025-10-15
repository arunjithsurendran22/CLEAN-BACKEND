import ERROR from "../../../frameworks/web-server/http-error";
import UserEntity from "../../../entities/user-entity";
import insertNewNode from "../user-node/insert";

/**
 * Authenticate user(register/login)
 * @param {Object} obj 
 * @param {any} authRepository 
 * @returns {UserEntity}
 */

const authUser = async (obj: {
    countryCode: string,
    mobileNumber: string,
    referralCode: string,
}, authRepository: any,
    userNodeRepository: any,
    settingsRepository: any): Promise<any> => {
    //find user data
    const userData: UserEntity = await authRepository.getUserDetails(obj.countryCode, obj.mobileNumber);
    if (userData && Object.keys(userData).length) {
        //handle login
        return userData;
    } else {
        //handle registration
        if (!obj.referralCode) throw new ERROR.NotFoundError("Referral code is missing!");

        if (!(await authRepository.findUserByOrgId(obj.referralCode.trim()))) throw new ERROR.NotFoundError("Referrer not found!");
        /**
         * @todo create orgId(referral code) and implenent referral logic
         */
        const orgId = await generateOrgId(authRepository, settingsRepository);

        const userEntity: UserEntity = new UserEntity(
            null,
            true,
            '',
            obj.countryCode,
            obj.mobileNumber,
            '',// email
            '',// profile image url
            [],// fcmTokens
            '',// aadhaar
            '',// PAN
            false, // ceiling achiever
            0, // ca count (total number of ceiling achievement)
            0, //ca total (total number of ceiling achievers under user)
            orgId,// orgId
            obj.referralCode.trim(),// parentId
            null, //packageId
            "INDEPENDENT", //packageName,
            0, //pv
            0,
            0,
            null,
            new Date(),
            null,
            new Date()
        )

        let userResponse = await authRepository.saveUserDetails(userEntity);
        // create user node
        await insertNewNode(userResponse._id, obj.referralCode.trim(), orgId, userNodeRepository);
        return userResponse
    }
};

/**
 * generate org id
 * @param authRepository 
 * @param settingsRepository 
 * @returns 
 */
const generateOrgId = async (authRepository: any, settingsRepository: any) => {
    let created: boolean = false;
    let orgId = await createOrgId(settingsRepository);
    while (!created) {
        let findUser = await authRepository.findUserByOrgId(orgId);
        if (findUser) orgId = await createOrgId(settingsRepository); else created = true;
    }
    return orgId;
}

const createOrgId = async (settingsRepository: any) => {
    const settings = await settingsRepository.findOneAndUpdate();
    if(settings && settings.currentOrgId){
        return settings.currentOrgId.toString();
    }else {
        throw new ERROR.NotFoundError("OrgId settings not found!")
    }
}

export default authUser;