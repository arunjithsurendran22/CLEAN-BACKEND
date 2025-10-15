import UserEntity from "../../entities/user-entity";

const userRepositoryInit: any = (repository: any): any => {

    const getOneUser = (userId: string): Promise<UserEntity> => repository.findUserById(userId);

    const updateUser = (userId: string, updateData: any) => repository.findUserByIdAndUpdate(userId, updateData);

    const getUsers = (pageNumber :string, pageSize :string, searchTag: string, packageId: string, getAll: string, fromDate: string, toDate: string, parentId: string ) => {
        return repository.findAllUsers(pageNumber, pageSize, searchTag, packageId, getAll, fromDate, toDate, parentId)
    }

    const getUsersXl = (pageNumber :string, pageSize :string, searchTag: string, packageId: string, getAll: string, fromDate: string, toDate: string, parentId: string ) => {
        return repository.findAllUsersXl(pageNumber, pageSize, searchTag, packageId, getAll, fromDate, toDate, parentId)
    }

    const updateUserWalletAndPromotionWalletBalances = (amount: number, userId: string) => repository.findUserAndUpdateWalletAndPromotionWalletBalance(amount, userId);
    
    const updateUserWalletBalance = (amount: number, userId: string) => repository.findUserAndUpdateWalletBalance(amount, userId);

    const addPromotionalWalletBalance = (amount: number, userId: string) => repository.findUserAndUpdatePromotionalWalletBalance(amount, userId);


    const getNumberOfChildsHavingSamePakage = (parentId: string, packageId: string) => {
        return repository.getCountOfChildsWithPackage(parentId, packageId)
    }

    const getSameOrLowerChildPackages = (parentId: string, sortNumber: number) => {
        return repository.findSameOrLowerChildPackages(parentId, sortNumber);

    }

    const getUserNodeData = (userId: string) => {
        return repository.getUserNodeData(userId)
    }
    
    return {
        getOneUser,
        updateUser,
        getUsers,
        getNumberOfChildsHavingSamePakage,
        updateUserWalletAndPromotionWalletBalances,
        updateUserWalletBalance,
        addPromotionalWalletBalance,
        getSameOrLowerChildPackages,
        getUsersXl,
        getUserNodeData
    }
}

export default userRepositoryInit;