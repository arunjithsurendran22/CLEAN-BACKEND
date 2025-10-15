import { Types } from "mongoose";
import PURCHASED_PACKAGE from "../models/purchased-package/purchased-package";
import { IPurchasedPackage } from "../models/purchased-package/purchased-package-model";

const packagePurchaseRepositoryImpl = () => {

    /**
     * Create new purchase
     * @param {IPurchasedPackage} packagePurchasedEntity 
     */
    const addPurchase = async (packagePurchasedEntity: IPurchasedPackage) => {
        packagePurchasedEntity._id = new Types.ObjectId()
        const newPurchase = await new PURCHASED_PACKAGE(packagePurchasedEntity).save();
        return newPurchase;
    }

    /**
     * Get purchased package
     * @param {string} userId 
     */
    const findPurchasedPackage = async (userId: string) => {

        let findQuery = {
            userId: new Types.ObjectId(userId),
            purchaseStatus: 'active'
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
                userId: 1,
                packageId: 1,
                packageName: 1,
                amountPaid: 1,
                orderId: 1,
                paymentId: 1,
                receipt: 1,
                purchaseStatus: 1,
                purchasedAt: 1,
                packageDetails: 1
            }
        }

        const purchasedPackage = await PURCHASED_PACKAGE.aggregate([
            {
                $match: findQuery,
            },
            lookUpPackage,
            unWind,
            projectData,
            {$sort: {purchasedAt :-1}}
        ]);
        if (purchasedPackage && purchasedPackage.length) {
            return purchasedPackage[0];
        } else {
            return null
        }
    }

    const findPurchasedPackageByOrgId = async (orgId: string) => {

        let findQuery = {
            orgId: orgId,
            purchaseStatus: 'active'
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
                userId: 1,
                packageId: 1,
                packageName: 1,
                amountPaid: 1,
                orderId: 1,
                paymentId: 1,
                receipt: 1,
                purchaseStatus: 1,
                purchasedAt: 1,
                packageDetails: 1
            }
        }

        const purchasedPackage = await PURCHASED_PACKAGE.aggregate([
            {
                $match: findQuery,
            },
            lookUpPackage,
            unWind,
            projectData,
            {$sort: {purchasedAt: -1}}
        ]);
        if (purchasedPackage && purchasedPackage.length) {
            return purchasedPackage[0];
        } else {
            return null
        }
    }

    const findPurchasedPackageByOrderId = async (orderId: string)=> {
        return await PURCHASED_PACKAGE.findOne({orderId})
    }

    const updatePurchase = async(id: string, updateEntity :any) => {
        return await PURCHASED_PACKAGE.findByIdAndUpdate(id, updateEntity, {new :true});
    }

    return {
        addPurchase,
        findPurchasedPackage,
        findPurchasedPackageByOrgId,
        findPurchasedPackageByOrderId,
        updatePurchase
    }
};

export default packagePurchaseRepositoryImpl;