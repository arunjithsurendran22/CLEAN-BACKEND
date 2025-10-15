import { Types } from "mongoose";
import WALLET from "../models/wallet/wallet";
import { IWallet } from "../models/wallet/wallet-model";

const walletRepositoryImpl = () => {

    /**
     * Create New wallet entry
     * @param { IAdView } walletEntity 
     */
    const insertOne = async (walletEntity: IWallet) => {
        walletEntity._id = new Types.ObjectId()
        const newWalletEntry = await new WALLET(walletEntity).save();
        return newWalletEntry;
    }

    /**
     * Get all wallet transactions with filters
     * @param { string } pageNumber 
     * @param { string } pageSize 
     * @param { string } userId 
     * @returns 
     */

    const findAllWalletTransactions = async (pageNumber: string, pageSize: string, userId: string, searchTag: string, fromDate: string, toDate: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
            userId :new Types.ObjectId(userId)
        };

        //apply searchTag
        if (searchTag) {
            const searchOption = {
                $or: [
                    { 'receipt': { $regex: searchTag, $options: 'i' } },
                    { 'narration': { $regex: searchTag, $options: 'i' } },
                    { 'source': { $regex: searchTag, $options: 'i' } }
                ],
            };
            Object.assign(findQuery, searchOption);
        }

        if (fromDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);

            findQuery.transactionDate = {
                $gte: dateFrom,
            };
        }

        if (toDate) {
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.transactionDate = {
                $lte: dateTo,
            };
        }

        if (fromDate && toDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.transactionDate = {
                $gte: dateFrom,
                $lte: dateTo,
            };
        }

        const count = await WALLET.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const walletTransactions = await WALLET.find(
            findQuery
        )
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { walletTransactions, hasNext };
    }

    const findAllWalletTransactionsAdmin = async (pageNumber: string, pageSize: string, userId: string, searchTag: string, fromDate: string, toDate: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        

        if(userId){
            findQuery.userId = new Types.ObjectId(userId)
        }

        //apply searchTag
        // if (searchTag) {
        //     const searchOption = {
        //         $or: [
        //             { 'receipt': { $regex: searchTag, $options: 'i' } },
        //             { 'narration': { $regex: searchTag, $options: 'i' } },
        //             { 'source': { $regex: searchTag, $options: 'i' } }
        //         ],
        //     };
        //     Object.assign(findQuery, searchOption);
        // }

        if (fromDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);

            findQuery.transactionDate = {
                $gte: dateFrom,
            };
        }

        if (toDate) {
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.transactionDate = {
                $lte: dateTo,
            };
        }

        if (fromDate && toDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.transactionDate = {
                $gte: dateFrom,
                $lte: dateTo,
            };
        }

        const lookUpUser = {
            $lookup: {
                from: 'cln_users',
                let: { userId: '$userId' },
                pipeline: [{ $match: { $expr: { $eq: ['$_id', '$$userId'] } } },
                {
                    $project: {
                        _id: 1, 
                        name: 1,
                        profileImageUrl: 1,
                        email :1, 
                        countryCode: 1,
                        mobileNumber: 1
                    }
                }
                ],

                as: 'userId',
            },
        };

        const unWindUser = {
            $unwind: '$userId',
        };

        let findQuery2 = {
            documentStatus: true
        }
        
        //apply searchTag 2
        if (searchTag) {
            const searchOption2 = {
                $or: [
                    { 'userId.mobileNumber': { $regex: searchTag, $options: 'i' } },
                    { 'receipt': { $regex: searchTag, $options: 'i' } },
                    { 'narration': { $regex: searchTag, $options: 'i' } },
                    { 'source': { $regex: searchTag, $options: 'i' } }
                ]
            };
            Object.assign(findQuery2, searchOption2);
        }

        const count = await WALLET.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        // const walletTransactions = await WALLET.find(
        //     findQuery
        // )
        // .populate({ path: 'userId', select:'_id name profileImageUrl email countryCode mobileNumber'})

        //     .sort({ createdAt: -1 })
        //     .skip(skip)
        //     .limit(limit);

        const walletTransactions = await WALLET.aggregate([
            {$match: findQuery },
            lookUpUser,
            unWindUser,
            {$match:findQuery2},
            {$sort:{createdAt: -1}},
            {$skip: skip},
            {$limit: limit}

        ])

        if (count > skip + limit) hasNext = true;

        return { walletTransactions, count,  hasNext };
    }

    return {
        findAllWalletTransactions,
        insertOne,
        findAllWalletTransactionsAdmin
    }
}

export default walletRepositoryImpl;