import { Types } from "mongoose";
import PROMOTION_WALLET from "../models/promotion-wallet/promotion-wallet";
import { IPromotionWallet } from '../models/promotion-wallet/promotion-wallet-model';
const { startOfMonth, endOfMonth } = require('date-fns');



const promotionWalletRepositoryImpl = () => {

    /**
     * Create New wallet entry
     * @param { IAdView } promotionWalletEntity 
     */
    const createWallet = async (promotionWalletEntity: IPromotionWallet) => {
        promotionWalletEntity._id = new Types.ObjectId()
        const newWalletEntry = await new PROMOTION_WALLET(promotionWalletEntity).save();
        return newWalletEntry;
    }

    /**
     * Find wallet entry
     */
    const findWallet = async (userId: string, transactionDate: Date) => {
        const findQuery = {
            userId: new Types.ObjectId(userId),
            transactionDate: transactionDate,
            documentStatus: true
        }
        return await PROMOTION_WALLET.findOne(findQuery);
    }

    /**
    * Get all wallet transactions with filters
    * @param { string } pageNumber 
    * @param { string } pageSize 
    * @param { string } userId 
    * @returns 
    */

    const findPromotionWalletTransactions = async (pageNumber: string, pageSize: string, userId: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
            userId: new Types.ObjectId(userId)
        };

        const count = await PROMOTION_WALLET.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const walletTransactions = await PROMOTION_WALLET.find(
            findQuery
        )
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { walletTransactions, hasNext };
    }

    const findPromotionWalletCredits = async (userId: string) => {

        //define find query
        let findQuery: any = {
            documentStatus: true,
            transactionType: 'credit',
            userId: new Types.ObjectId(userId)
        };

        const walletTransactions = await PROMOTION_WALLET.find(
            findQuery
        )

        return  walletTransactions
    }


    const findAdRevenueAnalytics = async (userId: string) => {

        // Get the first and last date of the current month
        const startDate = startOfMonth(new Date());
        const endDate = endOfMonth(new Date());

        // Generate an array of week numbers for the current month
        const totalWeeksInMonth = Math.ceil(endDate.getDate() / 7);
        const weeksArray = Array.from({ length: totalWeeksInMonth }, (_, i) => i + 1);

        // const pipeline :any = [
        //     {
        //         $match: {
        //             transactionDate: {
        //                 $gte: startDate,
        //                 $lte: endDate,
        //             },
        //         },
        //     },
        //     {
        //         $addFields: {
        //             weekOfMonth: {
        //                 $ceil: {
        //                     $divide: [{ $dayOfMonth: "$transactionDate" }, 7]
        //                 }
        //             }
        //         }
        //     },
        //     {
        //         $group: {
        //             _id: "$weekOfMonth",
        //             totalRevenue: { $sum: "$amount" },
        //         },
        //     },
        //     {
        //         $facet: {
        //             // Stage 1: Calculate revenue per week
        //             revenueData: [
        //                 {
        //                     $project: {
        //                         _id: 0,
        //                         weekOfMonth: "$_id",
        //                         totalRevenue: 1,
        //                     }
        //                 }
        //             ],
        //             // Stage 2: Generate all weeks in the current month
        //             allWeeks: [
        //                 {
        //                     $unwind: "$weeksArray"
        //                 },
        //                 {
        //                     $project: {
        //                         weekOfMonth: "$weeksArray"
        //                     }
        //                 }
        //             ]
        //         }
        //     },
        //     {
        //         $project: {
        //             combinedData: {
        //                 $map: {
        //                     input: weeksArray,
        //                     as: "week",
        //                     in: {
        //                         weekOfMonth: "$$week",
        //                         totalRevenue: {
        //                             $ifNull: [
        //                                 {
        //                                     $arrayElemAt: [
        //                                         {
        //                                             $filter: {
        //                                                 input: "$revenueData",
        //                                                 as: "revenue",
        //                                                 cond: { $eq: ["$$revenue.weekOfMonth", "$$week"] }
        //                                             }
        //                                         },
        //                                         0
        //                                     ]
        //                                 },
        //                                 0
        //                             ]
        //                         }
        //                     }
        //                 }
        //             }
        //         }
        //     },
        //     {
        //         $unwind: "$combinedData"
        //     },
        //     {
        //         $replaceRoot: {
        //             newRoot: "$combinedData"
        //         }
        //     },
        //     {
        //         $project: {
        //             _id: 0,
        //             weekOfMonth: 1,
        //             totalRevenue: 1
        //         }
        //     },
        //     {
        //         $sort: { weekOfMonth: 1 }
        //     }
        // ];

        // Execute the aggregation
        const pipeline: any = [
            {
                $match: {
                    userId :new Types.ObjectId(userId),
                    documentStatus: true,
                    transactionType: 'credit',
                    transactionDate: {
                        $gte: startDate,
                        $lte: endDate,
                    },
                },
            },
            {
                $addFields: {
                    weekOfMonth: {
                        $ceil: {
                            $divide: [{ $dayOfMonth: "$transactionDate" }, 7]
                        }
                    }
                }
            },
            {
                $group: {
                    _id: "$weekOfMonth",
                    totalRevenue: { $sum: "$amount" },
                },
            },
            {
                $project: {
                    _id: 0,
                    weekOfMonth: "$_id",
                    totalRevenue: 1,
                },
            },
            {
                $sort: { weekOfMonth: 1 }
            },
            {
                $facet: {
                    allWeeks: [
                        {
                            $project: {
                                weekOfMonth: {
                                    $literal: weeksArray
                                }
                            }
                        },
                        {
                            $unwind: "$weekOfMonth"
                        }
                    ],
                    revenueData: [
                        {
                            $project: {
                                weekOfMonth: 1,
                                totalRevenue: 1,
                            }
                        }
                    ]
                }
            },
            {
                $project: {
                    combinedData: {
                        $map: {
                            input: "$allWeeks",
                            as: "week",
                            in: {
                                weekOfMonth: "$$week.weekOfMonth",
                                totalRevenue: {
                                    $ifNull: [
                                        {
                                            $arrayElemAt: [
                                                {
                                                    $filter: {
                                                        input: "$revenueData",
                                                        as: "revenue",
                                                        cond: { $eq: ["$$revenue.weekOfMonth", "$$week.weekOfMonth"] }
                                                    }
                                                },
                                                0
                                            ]
                                        },
                                        0
                                    ]
                                }
                            }
                        }
                    }
                }
            },
            {
                $unwind: "$combinedData"
            },
            {
                $replaceRoot: {
                    newRoot: "$combinedData"
                }
            },
            {
                $project: {
                    weekOfMonth: 1,
                    totalRevenue: {
                        $cond: {
                            if: { $isArray: "$totalRevenue" },
                            then: { $arrayElemAt: ["$totalRevenue.totalRevenue", 0] },
                            else: "$totalRevenue"
                        }
                    }
                }
            },
            {
                $group: {
                    _id: { weekOfMonth: "$weekOfMonth" },
                    totalRevenue: { $first: "$totalRevenue" }
                }
            },
            {
                $project: {
                    _id: 0,
                    weekOfMonth: "$_id.weekOfMonth",
                    totalRevenue: 1
                }
            },
            {
                $sort: { weekOfMonth: 1 }
            }
        ];
        let responseData = await PROMOTION_WALLET.aggregate(pipeline);
        if(responseData.length){
            responseData.map((item)=> {
                if ((typeof item.totalRevenue) === 'object') item.totalRevenue = item.totalRevenue.totalRevenue
            })
        }

        return responseData

        



    }

    return {
        createWallet,
        findWallet,
        findPromotionWalletTransactions,
        findAdRevenueAnalytics,
        findPromotionWalletCredits
    }
}

export default promotionWalletRepositoryImpl