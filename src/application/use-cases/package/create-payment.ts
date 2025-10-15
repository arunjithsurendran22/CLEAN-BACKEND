import PurchasedPackageEntity from "../../../entities/purchased-package-entity";
import config from "../../../config/config";
import ERROR from "../../../frameworks/web-server/http-error";

/**
 * create payment for package purchase
 * @param {string}packageId 
 * @param {string}userId 
 * @param {any}packageRepository
 * @param {any}userRepository
 * @param {any}RazorpayService 
 * @returns 
 */
const createNewPayment = async (packageId: string, userId: string, deviceType: string, packageRepository: any, userRepository: any, packagePurchaseRepository: any, RazorpayService: any) => {
    const userDetails = await userRepository.getOneUser(userId);
    console.log(packageId, userId, userDetails)
    if (userDetails && userDetails._id) {
        const packageData = await packageRepository.getPackage(packageId)
        if (packageData && packageData._id) {

            /**
             * @todo check user already purchased a package or not
             */
            const subTotal = packageData.sellingPrice;
            const grandTotal = subTotal;

            const notes = {
                userId: userId,
                name: userDetails.name,
                phone: `+${userDetails.countryCode}${userDetails.mobileNumber}`,
                email: userDetails.email,
            };
            //create recceipt
            const receipt = await generateOrderNumber();
            //create razorpay order
            const razorpayService = new RazorpayService();
            const order: any = await razorpayService.createOrder(grandTotal, config.currency, receipt, notes);

            if (order && order.id) {
                const packagePurchasedDetails = await savePurchasedPackageDetails(userId, userDetails.orgId, packageId, packageData.packageName, order.id, receipt, grandTotal, deviceType, packagePurchaseRepository);
                if (packagePurchasedDetails && packagePurchasedDetails._id) {
                    return order;
                } else {
                    throw new ERROR.HttpError('Failed to save purchase details! Please try again later');
                }
            } else {
                throw new ERROR.HttpError('Payment gateway error! Failed to create payment order!');
            }

        } else {
            throw new ERROR.NotFoundError("Package details not found!")
        }

    } else {
        throw new ERROR.NotFoundError("User details not found!")
    }
}

/**
 * Generate random order numbers
 * @todo This function will generate random order numbers. Modify this method to generate a sequential order number
 * @returns
 */
async function generateOrderNumber() {
    const prefix = 'arm';
    const timestamp = Date.now(); // Current timestamp in milliseconds
    const random = Math.floor(Math.random() * 1000); // Random number between 0 and 999
    return `${prefix}_${timestamp}${random}`;
}

/**
 * Create new purchased package entity and save it in database
 * @param { string } userId
 * @param { string } packageId
 * @param { string } razorpay_order_id
 * @param { string } receipt
 * @param { number } grandTotal
 * @returns
 */
const savePurchasedPackageDetails = async (userId: string, orgId: string, packageId: string, packageName: string, razorpay_order_id: string, receipt: string, grandTotal: number, deviceType: string, packagePurchaseRepository: any) => {
    const packagePurchasedEntity: PurchasedPackageEntity = new PurchasedPackageEntity(
      null,
      true,
      userId,
      orgId,
      packageId,
      packageName,
      grandTotal,
      razorpay_order_id,
      "",
      receipt,
      'pending',
      new Date(),
      userId,
      new Date(),
      null,
      null,
      deviceType
    );
    return await packagePurchaseRepository.createPackagePurchase(packagePurchasedEntity);
  };

export default createNewPayment;