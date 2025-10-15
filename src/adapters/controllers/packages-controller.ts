import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import PackageEntity from "../../entities/package-entity";
import getAvailablePackages from "../../application/use-cases/package/get-all";
import getPackageDetails from "../../application/use-cases/package/get-one";
import createNewPayment from "../../application/use-cases/package/create-payment";
import verifiyPurchasePayment from "../../application/use-cases/package/verify-payment";
import PurchasedPackageEntity from "../../entities/purchased-package-entity";
import getPurchasedPackageDetails from "../../application/use-cases/package/get-purchased";

const packageController = (
    packageRepositoryInit: any,
    packageRepositoryImpl: any,
    userRepositoryInit: any,
    userRepositoryImpl: any,
    packagePurchaseRepositoryInit: any,
    packagePurchaseRepositoryImpl: any,
    RazorpayService: any
) => {

    //initialize repositories
    const repository = packageRepositoryInit(packageRepositoryImpl());
    const userRepository = userRepositoryInit(userRepositoryImpl());
    const packagePurchaseRepository = packagePurchaseRepositoryInit(packagePurchaseRepositoryImpl());

    /**
     * Get available packages
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getPackages = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            let packages = await getAvailablePackages(repository);
            //send response
            let getAvailablePackagesResponse: ApiResponse<{ packages: PackageEntity[] }> = new ApiResponse<{ packages: PackageEntity[] }>({ packages: packages }, 200, "Success!");
            res.json(getAvailablePackagesResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get package details 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getPackage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const packageId = req.params.id as string;
            let packageData = await getPackageDetails(packageId, repository);
            //send response
            let getAvailablePackageResponse: ApiResponse<{ package: PackageEntity }> = new ApiResponse<{ package: PackageEntity }>({ package: packageData }, 200, "Success!");
            res.json(getAvailablePackageResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * create payment
     * @param { Request } req 
     * @param { Response } res 
     * @param { NextFunction } next 
     */
    const createPaymentForPackagePurchase = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.body.loginUserId as string;
            const packageId = req.body.packageId as string;
            const deviceType = req.body.deviceType ? req.body.deviceType as string  : '';
            const paymentOrderDetails: any | null = await createNewPayment(packageId, userId, deviceType, repository, userRepository, packagePurchaseRepository, RazorpayService);
            let apiRespose: ApiResponse<{ paymentOrderDetails: any }> = new ApiResponse<{ paymentOrderDetails: any }>({ paymentOrderDetails: paymentOrderDetails }, 201, "Success!");
            res.json(apiRespose);
        } catch (e) {
            next(e);
        }
    };

    /**
     * This api will be called after the payment completion from client side
     * @param { Request } req
     * @param { Response } res
     * @param { Next } next
     */
    const verifyPaymentForPackagePurchase = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.body.loginUserId as string;
            const order_id = req.body.order_id;
            const payment_id = req.body.payment_id;
            const razorpay_signature = req.headers['x-razorpay-signature'] as string;

            const purchasedPackageDetails: any | null = await verifiyPurchasePayment(userId, order_id, payment_id, razorpay_signature, packagePurchaseRepository, userRepository, RazorpayService);
            let apiRespose: ApiResponse<{ purchasedPackageDetails: any }> = new ApiResponse<{ purchasedPackageDetails: any }>({ purchasedPackageDetails: purchasedPackageDetails }, 200, "Success!");
            res.json(apiRespose);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Get purchased package details 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getPurchasedPackage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.body.id as string;
            let purchasedPackageData = await getPurchasedPackageDetails(userId, packagePurchaseRepository);
            //send response
            let getPurchasedPackageResponse: ApiResponse<{ purchasedPackage: PurchasedPackageEntity }> = new ApiResponse<{ purchasedPackage: PurchasedPackageEntity }>({ purchasedPackage: purchasedPackageData }, 200, "Success!");
            res.json(getPurchasedPackageResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get purchased package of user from admin 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getPurchasedPackageForUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.query.userId as string;
            let purchasedPackageData = await getPurchasedPackageDetails(userId, packagePurchaseRepository);
            //send response
            let getPurchasedPackageResponse: ApiResponse<{ purchasedPackage: PurchasedPackageEntity }> = new ApiResponse<{ purchasedPackage: PurchasedPackageEntity }>({ purchasedPackage: purchasedPackageData }, 200, "Success!");
            res.json(getPurchasedPackageResponse);
        } catch (error) {
            next(error);
        }
    }

    return {
        getPackages,
        getPackage,
        createPaymentForPackagePurchase,
        verifyPaymentForPackagePurchase,
        getPurchasedPackage,
        getPurchasedPackageForUser
    }
}

export default packageController;