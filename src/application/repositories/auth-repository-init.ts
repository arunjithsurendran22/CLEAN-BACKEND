import UserEntity from "../../entities/user-entity";

const authRepositoryInit: any = (repository: any): any => {

    const getUserDetails = (countryCode: string, mobileNumber: string): Promise<UserEntity> => repository.findUser(countryCode, mobileNumber);

    const saveUserDetails = (userEntity: UserEntity) => {
        return repository.addUser(userEntity);
    }

    const addFcmToken = (fcmToken: string, userId: string) => {
        repository.updateFcmToken(fcmToken, userId);
    }

    const findUserByOrgId = (orgId :string) => {
        return repository.getUserByOrgId(orgId);
    }
    
    return {
        getUserDetails,
        saveUserDetails,
        addFcmToken,
        findUserByOrgId
    }
}

export default authRepositoryInit;