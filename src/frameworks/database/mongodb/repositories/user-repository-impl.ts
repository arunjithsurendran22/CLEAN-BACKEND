import { Types } from "mongoose";
import USER from "../models/user/user";
import USER_NODE from "../models/user-node/user-node";

const userRepositoryImpl = () => {

    /**
     * Find user by Id
     * @param {string} userId 
     * @returns 
     */
    const findUserById = async (userId: string) => {
        const userData = await USER.findById(userId)
        return userData
    };

    /**
     * Find user by ID and update
     * @param {string} userId 
     * @param {any}updateData 
     * @returns 
     */
    const findUserByIdAndUpdate = async (userId: string, updateData: any) => {
        const updatedData = await USER.findByIdAndUpdate(userId, updateData, { new: true });
        return updatedData
    }

    const findUserAndUpdateWalletBalance = async (amount: number, userId: string) => {
        let updateData = {
            $inc: { walletBalance: amount }, //decrement the available slot by one
        }
        const updatedData = await USER.findByIdAndUpdate(userId, updateData, { new: true });
        return updatedData
    }

    /**
     * Find user by ID and update
     * @param {string} userId 
     * @param {any}updateData 
     * @returns 
     */
    const findUserAndUpdateWalletAndPromotionWalletBalance = async (amount: number, userId: string) => {
        let updateData = {
            $inc: { walletBalance: amount, promotionWalletBalance: -amount }, //decrement the available slot by one
        }
        const updatedData = await USER.findByIdAndUpdate(userId, updateData, { new: true });
        return updatedData
    }

    const findUserAndUpdatePromotionalWalletBalance = async (amount: number, userId: string) => {
        let updateData = {
            $inc: { promotionWalletBalance: amount }, //decrement the available slot by one
        }
        const updatedData = await USER.findByIdAndUpdate(userId, updateData, { new: true });
        return updatedData
    }

    const findSameOrLowerChildPackages = async (parentId: string, sortNumber: number) => {

        let findQuery = {
            parentId: parentId
        }

        let lookUpPackage = {
            $lookup: {
                from: 'cln_packages',
                let: {
                    packageId: "$packageId",
                    documentStatus: true
                },
                pipeline: [{
                    $match: {
                        $expr: {
                            $and: [
                                {
                                    $eq: [
                                        "$_id",
                                        { $toObjectId: "$$packageId" }
                                    ]
                                },
                                {
                                    $eq: [
                                        "$documentStatus",
                                        "$$documentStatus"
                                    ]
                                }
                            ]
                        }
                    }
                }],
                as: 'packageDetails'
            }
        }

        let unWind = {
            $unwind: "$packageDetails"
        }

        let projectData = {
            $project: {
                               
                _id: 1,
                name: 1,
                countryCode: 1,
                mobileNumber: 1,
                ceilingAchiever: 1,
                caCount: 1,
                orgId: 1,
                parentId: 1,
                packageId: 1,
                packageName: 1,
                PV: 1,
                createdAt: 1,
                packageDetails: 1
            }
        }

        let findQuery2 = {
            "packageDetails.sortNumber": {
                $gte: sortNumber
            }
        }

        const users = await USER.aggregate([
            {
                $match: findQuery,
            },
            lookUpPackage,
            unWind,
            projectData,
            {$match: findQuery2},
        ]);
        if (users && users.length) {
            return users;
        } else {
            return []
        }
    }



    /**
     * Get all users with filters
     * @param { string } pageNumber 
     * @param { string } pageSize 
     * @param { string } searchTag 
     * @param { string } packageId 
     * @param { string } getAll
     * @param { string } packageId
     * @param { string } fromDate
     * @param { string } toDate
     * @returns 
     */

    const findAllUsers = async (
        pageNumber: string,
        pageSize: string,
        searchTag: string,
        packageId: string,
        getAll: string,
        fromDate: string,
        toDate: string,
        parentId: string
    ) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        //apply searchTag
        if (searchTag) {
            const searchOption = {
                $or: [
                    { 'name': { $regex: searchTag, $options: 'i' } },
                    { 'mobileNumber': { $regex: searchTag, $options: 'i' } },
                    { 'email': { $regex: searchTag, $options: 'i' } },
                    { 'orgId': { $regex: searchTag, $options: 'i' } }
                ],
            };
            Object.assign(findQuery, searchOption);
        }
        const getAllItems = (getAll && getAll == 'true') ? true : false;

        if (packageId) {
            let packageFilter = {
                packageId: new Types.ObjectId(packageId)
            }
            if(!getAllItems){
                Object.assign(findQuery, packageFilter);
            }

        }

        // if (!packageId && !getAllItems) {
        //     let packageFilter = {
        //         documentStatus: true,
        //         packageId: null
        //     }
        //     Object.assign(findQuery, packageFilter);

        // }

        if (fromDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);

            findQuery.createdAt = {
                $gte: dateFrom,
            };
        }

        if (toDate) {
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.createdAt = {
                $lte: dateTo,
            };
        }

        if (fromDate && toDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.createdAt = {
                $gte: dateFrom,
                $lte: dateTo,
            };
        }

        if(parentId){
            findQuery.parentId = parentId
        }

        const count = await USER.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        console.log(findQuery)

        const users = await USER.find(
            findQuery,
            '_id name name countryCode mobileNumber email profileImageUrl fcmTokens ceilingAchiever caCount orgId parentId packageId packageName PV walletBalance promotionWalletBalance createdAt')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { users, count,  hasNext };
    }

        /**
     * Get all users with filters
     * @param { string } pageNumber 
     * @param { string } pageSize 
     * @param { string } searchTag 
     * @param { string } packageId 
     * @param { string } getAll
     * @param { string } packageId
     * @param { string } fromDate
     * @param { string } toDate
     * @returns 
     */

        const findAllUsersXl = async (
            pageNumber: string,
            pageSize: string,
            searchTag: string,
            packageId: string,
            getAll: string,
            fromDate: string,
            toDate: string,
            parentId: string
        ) => {
            let skip = 0;
            let limit = 2000;
            let hasNext = false;
    
            if (pageSize) limit = parseInt(pageSize);
            if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;
    
            //define find query
            let findQuery: any = {
                documentStatus: true,
            };
    
            //apply searchTag
            if (searchTag) {
                const searchOption = {
                    $or: [
                        { 'name': { $regex: searchTag, $options: 'i' } },
                        { 'mobileNumber': { $regex: searchTag, $options: 'i' } },
                        { 'email': { $regex: searchTag, $options: 'i' } },
                        { 'orgId': { $regex: searchTag, $options: 'i' } }
                    ],
                };
                Object.assign(findQuery, searchOption);
            }
            //const getAllItems = (getAll && getAll == 'true') ? true : false;
    
            // if (packageId) {
            //     let packageFilter = {
            //         packageId: new Types.ObjectId(packageId)
            //     }
            //     if(!getAllItems){
            //         Object.assign(findQuery, packageFilter);
            //     }
    
            // }
    
            // if (!packageId && !getAllItems) {
            //     let packageFilter = {
            //         documentStatus: true,
            //         packageId: null
            //     }
            //     Object.assign(findQuery, packageFilter);
    
            // }
    
            if (fromDate) {
                const dateFrom = new Date(fromDate);
                dateFrom.setHours(0, 0, 0, 0);
    
                findQuery.createdAt = {
                    $gte: dateFrom,
                };
            }
    
            if (toDate) {
                const dateTo = new Date(toDate);
                dateTo.setHours(23, 59, 59, 999);
    
                findQuery.createdAt = {
                    $lte: dateTo,
                };
            }
    
            if (fromDate && toDate) {
                const dateFrom = new Date(fromDate);
                dateFrom.setHours(0, 0, 0, 0);
                const dateTo = new Date(toDate);
                dateTo.setHours(23, 59, 59, 999);
    
                findQuery.createdAt = {
                    $gte: dateFrom,
                    $lte: dateTo,
                };
            }
    
            if(parentId){
                findQuery.parentId = parentId
            }

            const lookupBankAccount = {
                $lookup: {
                  from: 'cln_bank_accounts',
                  let: { userId:"$_id", documentStatus: true, primary: true },
                  pipeline: [
                    {
                      $match: {
                        $expr: {
                          $and: [
                            {
                              $eq: ['$userId', '$$userId'],
                            },
                            {
                              $eq: ['$primary', '$$primary'],
                            }
                            
                          ],
                        },
                      },
                    },
                  ],
                  as: 'bankAccountDetails',
                },
              };
    
            const count = await USER.countDocuments(findQuery);
            //update limit parameter if no limit provided
            if (!limit) limit = count;

            let project = {
                $project: {
                    _id : 1,
                    name: 1,
                    countryCode: 1,
                    mobileNumber: 1,
                    email: 1,
                    profileImageUrl: 1,
                    fcmTokens: 1,
                    ceilingAchiever: 1,
                    caCount: 1,
                    orgId: 1,
                    parentId: 1,
                    packageId: 1,
                    packageName: 1,
                    PV: 1,
                    walletBalance: 1,
                    promotionWalletBalance: 1,
                    createdAt: 1,
                    bankAccountDetails: 1
                }
            }

            const users = await USER. aggregate([
                {
                    $match: findQuery
                },
                lookupBankAccount,
                project,
                {$sort: {createdAt: 1}},
                {$skip: skip},
                {$limit: limit}
            ])
    
            //console.log(users)
            // const users = await USER.find(
            //     findQuery,
            //     '_id name countryCode mobileNumber email profileImageUrl fcmTokens ceilingAchiever caCount orgId parentId packageId packageName PV walletBalance promotionWalletBalance createdAt')
            //     .sort({ createdAt: -1 })
            //     .skip(skip)
            //     .limit(limit);
            if (count > skip + limit) hasNext = true;
    
            return { users, count,  hasNext };
        }

    /**
     * get count of childs with package
     * @param {string} parentId 
     * @param {string} packageId 
     * @returns 
     */
    
    const getCountOfChildsWithPackage = async (parentId: string, packageId: string) => {
        const query = {
            parentId: parentId,
            packageId: new Types.ObjectId(packageId),
            documentStatus: true
        }
        return await USER.countDocuments(query);
    }

    const getUserNodeData = async (userId: string) => {
        return await USER_NODE.findOne({userId: new Types.ObjectId(userId)})
    }

    return {
        findUserById,
        findUserByIdAndUpdate,
        findAllUsers,
        getCountOfChildsWithPackage,
        findUserAndUpdateWalletBalance,
        findUserAndUpdateWalletAndPromotionWalletBalance,
        findUserAndUpdatePromotionalWalletBalance,
        findSameOrLowerChildPackages,
        findAllUsersXl,
        getUserNodeData
    };
};

export default userRepositoryImpl;