import ERROR from "../../../frameworks/web-server/http-error";
//import config from "../../../config/config";

/**
 * verify payment for package purchase and update purchase status
 * userId, order_id, payment_id, razorpay_signature, packagePurchaseRepository, RazorpayService
 * @param {string}userId 
 * @param {string}order_id 
 * @param {string}payment_id 
 * @param {string}razorpay_signature
 * @param {any} packagePurchaseRepository
 * @param {any} userRepository
 * @param {any}RazorpayService 
 * @returns 
 */
const verifiyPurchasePayment = async (
    userId: string, 
    order_id: string, 
    payment_id: string, 
    razorpay_signature: string, 
    packagePurchaseRepository: any,
    userRepository: any,
    RazorpayService: any
) => {
    const purchasedPackageDetails = await packagePurchaseRepository.findPurchaseDetailsByPaymentOrder(order_id);

    if (purchasedPackageDetails && purchasedPackageDetails._id && purchasedPackageDetails.purchaseStatus == 'pending') {
        //verify razorpay payment
        // const razorpayService = new RazorpayService();
        // const verificationResult = await razorpayService.verifyAndCapturePayment(
        //     order_id,
        //     payment_id,
        //     purchasedPackageDetails.amountPaid,
        //     config.currency,
        //     razorpay_signature,
        // );

        // if (verificationResult) {
            //update purchase status
            const updatedOrder = await updatePackagePurchase(purchasedPackageDetails._id.toString(), payment_id, packagePurchaseRepository);
            //update package details of user
            await updatePackageForUser(userId, purchasedPackageDetails.packageId, purchasedPackageDetails.packageName, userRepository);
            //update CA value for parent
            await updateCA(userId, purchasedPackageDetails.packageId, userRepository, packagePurchaseRepository);
            //return response
            return updatedOrder;
        // } else {
        //     throw new ERROR.HttpError('Failed to verify payment!');
        // }
    } else {
        throw new ERROR.NotFoundError('Order details not found!');
    }
}

/**
 * Update purchase details after payment verification.
 * @param { string } id objectId of the purchase.
 * @param { string } payment_id razorpay payment id.
 * @returns
 */
const updatePackagePurchase = async (id: string, payment_id: string, packagePurchaseRepository: any) => {
    const updateData = {
        purchaseStatus: 'active',
        paymentId: payment_id,
    };
    return await packagePurchaseRepository.updatePurchaseData(id, updateData);
};

/**
 * update package details in user entity
 * @param {string}userId 
 * @param {string} packageId 
 * @param {string} packageName 
 * @param userRepository 
 */
const updatePackageForUser = async (userId: string, packageId:string, packageName: string, userRepository: any) => {
    let updateData = {
        packageId: packageId,
        packageName: packageName
    }
    await userRepository.updateUser(userId, updateData)
}

/**
 * Update CA value in parent
 * @param {string} userId 
 * @param {string} packageId 
 * @param {string} userRepository 
 * @param {any} packagePurchaseRepository 
 */
const updateCA = async ( userId: string, packageId: string, userRepository:any, packagePurchaseRepository:any ) => {
    //get user data
    const userData = await userRepository.getOneUser(userId);
    //get package of parent
    const purchasedPackageOfParent = await packagePurchaseRepository.getPurchasedPackageByOrgId(userData.parentId);
    //check parent and child have same package
    if(purchasedPackageOfParent && (purchasedPackageOfParent.packageDetails._id.toString() == packageId)) {
        //get total no of child having sane package
        const noOfChildsWithPackage: number = await userRepository.getNumberOfChildsHavingSamePakage(userData.parentId, packageId);
        if(noOfChildsWithPackage && (noOfChildsWithPackage >= purchasedPackageOfParent.packageDetails.CA)){
            //update parent data
            let updateData = {
                ceilingAchiever: true,
                caCount: Math.floor(noOfChildsWithPackage/(purchasedPackageOfParent.packageDetails.CA)),
                caTotal: noOfChildsWithPackage
            }
            await userRepository.updateUser(purchasedPackageOfParent.userId, updateData);
        } 
    }
}

export default verifiyPurchasePayment;