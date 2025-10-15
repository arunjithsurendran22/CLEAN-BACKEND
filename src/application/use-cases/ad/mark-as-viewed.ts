import PromotionWalletEntity from "../../../entities/promotion-wallet-entity";
import AdViewEntity from "../../../entities/ads-view-entity";
import config from "../../../config/config";

/**
 * Mark an ad as watched.
 * Check all daily ads are watched and credit promotion wallet amount accordingly.
 * @param {string}userId 
 * @param {string}adId 
 * @param adsRepository 
 * @param adsViewRepository 
 * @param promotionWalletRepository 
 * @param userRepository
 * @param packagePurchaseRepository
 * @returns 
 */
const markAdAsRead = async (
    userId: string,
    adId: string,
    adsRepository: any,
    adsViewRepository: any,
    promotionWalletRepository: any,
    userRepository: any,
    packagePurchaseRepository: any) => {
    /**
     * Create a new date object for filtration. 
     * This date object will also be used as `dateWatched` for new entries.
     */
    let dateString = new Date().toISOString().split('T')[0];
    let dateWatched = new Date(dateString);

    /**Checking current view status for the day*/
    const getExistingView = await adsViewRepository.findOneViewed(userId, adId, dateWatched);
    if (getExistingView && getExistingView._id) return getExistingView;

    //Create new entry for ad view
    let adViewEntity: AdViewEntity = new AdViewEntity(
        null,
        true,
        adId,
        userId,
        dateWatched,
        userId,
        new Date(),
        null,
        null
    )
    //Save it to databse and retun the result
    let adViewData = await adsViewRepository.addNewView(adViewEntity);
    //verify response
    if (adViewData && adViewData._id) {
        /**
         * Check for ad view completion and credit payment to wallet
         */
        let viewedAll: boolean = await checkAdViewCompletion(userId, dateWatched, adsRepository, adsViewRepository);
        if (viewedAll){
             await creditPromotionWallet(
            userId,
            dateWatched,
            promotionWalletRepository,
            userRepository,
            packagePurchaseRepository)
        }
    }
    return adViewData;
}

/**
 * Function to check all daily ads are watched or not
 * @param {string}userId 
 * @param {Date}dateWatched 
 * @param adsRepository 
 * @param adsViewRepository 
 * @returns 
 */
const checkAdViewCompletion = async (
    userId: string,
    dateWatched: Date,
    adsRepository: any,
    adsViewRepository: any) => {
    //find no of ad.s watched
    let viewedCount = await adsViewRepository.findViewedCount(userId, dateWatched);
    //find total ad. count
    let adCount = await adsRepository.getAdsCount();
    //comapare and return result
    return (viewedCount == adCount) ? true : false;
}

/**
 * Calculate promotion wallet amount and credit that amout to user by creating new wallet entry in database
 * @function creditPromotionWallet
 * @param userId 
 * @param dateWatched 
 * @param promotionWalletRepository 
 * @returns 
 */
const creditPromotionWallet = async (
    userId: string,
    dateWatched: Date,
    promotionWalletRepository: any,
    userRepository: any,
    packagePurchaseRepository: any) => {

    //Checking promotion wallet amount is already credited or not
    const findWallet = await promotionWalletRepository.getWallet(userId, dateWatched, 'credit');
    if (findWallet && findWallet._id) {
        return;
    } else {
        //
        const independentLimitExceeded = await checkIndependentLimitExceeded(userId, packagePurchaseRepository, promotionWalletRepository);
        if(independentLimitExceeded) return;
        //calculate amount
        const amountAndSplit = await calculatePromotionWalletAmount(userId, userRepository, packagePurchaseRepository);
        //generate a receipt
        const receipt = await generateReceipt();

        //create new wallet entity
        let promotionWalletEntity: PromotionWalletEntity = new PromotionWalletEntity(
            null,
            true,
            new Date(),
            'credit',
            userId,
            'promotion wallet per day',
            amountAndSplit.amount,
            amountAndSplit.split,
            receipt,//receipt
            userId,
            new Date(),
            null,
            null
        )
        //save to database and return data
        let promotionWallet =  await promotionWalletRepository.addToWallet(promotionWalletEntity);
        await userRepository.addPromotionalWalletBalance(amountAndSplit.amount, userId);
        return promotionWallet;

    }

}

const checkIndependentLimitExceeded = async (userId: string, packagePurchaseRepository: any, promotionWalletRepository: any) => {
    const purchasedPackageData = await packagePurchaseRepository.getPurchasedPackage(userId);

    //if user alredy purchased a package then there is no independent limit for promotion waller credit
    if (purchasedPackageData && purchasedPackageData._id) {
        return false;
    } else {

        let creditTransactions = await promotionWalletRepository.getPromotionWalletCredits(userId);

        if (creditTransactions && creditTransactions.length) {

            let totalCredits = 0;
            let limitExceeded = false;

            for(let i = 0; i< creditTransactions.length; i++){
                totalCredits += creditTransactions[i].amount;
                
                if(totalCredits >=100) {
                    limitExceeded = true;
                    break;
                }
            }
            return limitExceeded;

        } else {
            return false;
        }

    }
} 

/**
 * Calculate promotional wallet per day
 * @param {string} userId 
 * @param userRepository 
 * @param packagePurchaseRepository 
 * @returns 
 */
const calculatePromotionWalletAmount = async (userId: string, userRepository: any, packagePurchaseRepository: any) => {
    //get user data
    const userData = await userRepository.getOneUser(userId);

    //get user package
    const purchasedPackageData = await packagePurchaseRepository.getPurchasedPackage(userId);

    if (purchasedPackageData && purchasedPackageData._id) {
        const PWD = purchasedPackageData.packageDetails.PWD; //promotional wallet amount a user will get (per day)
        const caCount = userData.caCount; //total no. of ceiling achievements
        const sameOrLowerChildPackages = await  userRepository.getSameOrLowerChildPackages(userData.orgId, purchasedPackageData.packageDetails.sortNumber);
        let TotalCLDAdded = 0;
        if(sameOrLowerChildPackages && sameOrLowerChildPackages.length){
            TotalCLDAdded = sameOrLowerChildPackages.reduce((sum: number, item: any) => sum + item.packageDetails.CLDAdded, 0);
        }
        
        const CLDAdded = purchasedPackageData.packageDetails.CLDAdded; // additional promotional wallet amount based on users current package.
        let maxCLDAdded = CLDAdded * purchasedPackageData.packageDetails.CA;
        TotalCLDAdded = (TotalCLDAdded > maxCLDAdded) ? maxCLDAdded : TotalCLDAdded;
        //calculate amout and split data
        const amount = PWD + TotalCLDAdded;
        const split = {
            pwd: PWD,
            CLDAddon: TotalCLDAdded,
            CACount: caCount
        }
        //return data
        return { amount, split }
    } else {
        const amount = parseFloat(config.PWDIndependent ? config.PWDIndependent : '5');
        const split = {
            pwd: parseFloat(config.PWDIndependent ? config.PWDIndependent : '5'),
            CLDAddon: 0,
            CACount: 0
        }
        return { amount, split }
    }

}

/**
 * @todo make it sequential
 * Generate receipt
 * @returns
 */
const generateReceipt = async () => {
    const prefix = 'arm';
    const timestamp = Date.now(); // Current timestamp in milliseconds
    const random = Math.floor(Math.random() * 1000); // Random number between 0 and 999
    return `${prefix}_${timestamp}${random}`;
}

export default markAdAsRead;