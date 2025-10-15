import { Request, Response, NextFunction } from "express";
import ApiResponse from "../models/api-response";
import UserEntity from "../../entities/user-entity";
import getUserDetails from "../../application/use-cases/user/get-user";
import updateUserDetails from "../../application/use-cases/user/update-user";
import updateUserImage from "../../application/use-cases/user/update-user-image";
import getAllUsers from "../../application/use-cases/user/get-all-users";
import ERROR from "../../frameworks/web-server/http-error";
import getPrimaryBankAccount from "../../application/use-cases/bank-account/find-primary";
import getPrimaryAddressUseCase from "../../application/use-cases/address/find-primary";
import BankAccountEntity from "../../entities/bank-account-entity";
import AddressEntity from "../../entities/address-entity";
import getUserNodeData from "../../application/use-cases/user/get-user-node";

const userController = (
    userRepositoryInit: any,
    userRepositoryImpl: any,
    bankAccountRepositoryInit: any,
    bankAccountRepositoryImpl: any,
    addressRepositoryInit: any,
    addressRepositoryImpl: any,
    upload: any
) => {

    //initialize repositories
    const repository = userRepositoryInit(userRepositoryImpl());
    const addressRepository = addressRepositoryInit(addressRepositoryImpl());
    const bankAccountRepository = bankAccountRepositoryInit(bankAccountRepositoryImpl());

    /**
     * Get user profile details
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getUserProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.body.loginUserId;
            //get user details
            let userProfile = await getUserDetails(userId, repository);
            //send response
            let authUserResponse: ApiResponse<{ profile: UserEntity }> = new ApiResponse<{ profile: UserEntity }>({ profile: userProfile }, 200, "Success!");
            res.json(authUserResponse);

        } catch (error) {
            next(error);
        }
    }

    /**
     * Update user profile details
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const updateUserProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.body.loginUserId;
            //get user details
            let userProfile = await updateUserDetails(userId, req.body.name, req.body.email, req.body.aadhaar, req.body.PAN, repository);
            //send response
            let updateUserResponse: ApiResponse<{ profile: UserEntity }> = new ApiResponse<{ profile: UserEntity }>({ profile: userProfile }, 200, "Success! Profile Details Updated");
            res.json(updateUserResponse);

        } catch (error) {
            next(error);
        }
    }

    /**
     * Update user profile details
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const updateUserProfileImage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.body.loginUserId;
            //get user details
            let userProfile = await updateUserImage(userId, req.body.profileImageUrl, repository);
            //send response
            let updateUserResponse: ApiResponse<{ profile: UserEntity }> = new ApiResponse<{ profile: UserEntity }>({ profile: userProfile }, 200, "Success!");
            res.json(updateUserResponse);

        } catch (error) {
            next(error);
        }
    }

     /**
     * Get All Users for admin 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
     const getUserProfiles = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {

            const pageNumber =  req.query.pageNumber ? req.query.pageNumber as string : '';
            const pageSize = req.query.pageSize ? req.query.pageSize as string : '';
            const searchTag = req.query.searchTag ? req.query.searchTag as string : '';
            const packageId = req.query.packageId ?  req.query.packageId as string : '';
            const getAll = req.query.getAll ? req.query.getAll as string : ''; //"true" or "false"

            const fromDate: string = req.query.fromDate ? (req.query.fromDate as string) : '';
            const toDate: string = req.query.toDate ? (req.query.toDate as string) : '';
            const parentId = req.query.parentId ?  req.query.parentId as string : '';

            let users = await getAllUsers(pageNumber, pageSize, searchTag, packageId, getAll, fromDate, toDate, parentId, repository);
            //send response
            let userResponse: ApiResponse<{ users: UserEntity[], count: number, hasNext: boolean }> = new ApiResponse<{ users: UserEntity[], count: number,  hasNext: boolean }>(users, 200, "Success!");
            res.json(userResponse);
        } catch (error) {
            next(error);
        }
    }

     /**
     * Get All Referrals By user 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
     const getReferredList = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {

            const pageNumber =  req.query.pageNumber ? req.query.pageNumber as string : '';
            const pageSize = req.query.pageSize ? req.query.pageSize as string : '';
            const parentId = req.query.parentId ?  req.query.parentId as string : '';

            let users = await getAllUsers(pageNumber, pageSize, '', '', '', '', '', parentId, repository);
            //send response
            let userResponse: ApiResponse<{ users: UserEntity[], count: number, hasNext: boolean }> = new ApiResponse<{ users: UserEntity[], count: number, hasNext: boolean }>(users, 200, "Success!");
            res.json(userResponse);
        } catch (error) {
            next(error);
        }
    }

     /**
     * Get All Referrals By user from admin 
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
     const getReferredListFromAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {

            const pageNumber =  req.query.pageNumber ? req.query.pageNumber as string : '';
            const pageSize = req.query.pageSize ? req.query.pageSize as string : '';
            const parentId = req.query.parentId ?  req.query.parentId as string : '';
            const searchTag = req.query.searchTag ? req.query.searchTag as string : '';
            const fromDate: string = req.query.fromDate ? (req.query.fromDate as string) : '';
            const toDate: string = req.query.toDate ? (req.query.toDate as string) : '';

            let users = await getAllUsers(pageNumber, pageSize, searchTag, '', '', fromDate, toDate, parentId, repository);
            //send response
            let userResponse: ApiResponse<{ users: UserEntity[], count: number, hasNext: boolean }> = new ApiResponse<{ users: UserEntity[], count: number, hasNext: boolean }>(users, 200, "Success!");
            res.json(userResponse);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get user profile details
     * @param {Request} req 
     * @param {Response} res 
     * @param {NextFunction} next 
     */
    const getUserProfileFromAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.params.userId as string;
            if(!userId) throw new ERROR.BadRequestError("User id missing!")
            //get user details
            let userProfile : any = await getUserDetails(userId, repository);
            let userNodeData = await getUserNodeData(userId, repository);
            let plainObject = userProfile.toObject();
            let profile = {...plainObject, groupedPV: userNodeData.groupedPV}
            let bankAccount = await getPrimaryBankAccount(userId, bankAccountRepository);
            let address = await getPrimaryAddressUseCase(userId, addressRepository);

            //send response
            let authUserResponse: ApiResponse<{ profile: any, bankAccount: BankAccountEntity, address: AddressEntity }> = new ApiResponse<{ profile: any, bankAccount: BankAccountEntity, address: AddressEntity }>({ profile: profile, bankAccount: bankAccount, address: address  }, 200, "Success!");
            res.json(authUserResponse);

        } catch (error) {
            next(error);
        }
    }

    // const viewAllUsersXl = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    //     try {
    
    //         const pageNumber =  req.query.pageNumber ? req.query.pageNumber as string : '';
    //         const pageSize = req.query.pageSize ? req.query.pageSize as string : '';
    //         const searchTag = req.query.searchTag ? req.query.searchTag as string : '';
    //         const packageId = req.query.packageId ?  req.query.packageId as string : '';
    //         const getAll = req.query.getAll ? req.query.getAll as string : ''; //"true" or "false"

    //         const fromDate: string = req.query.fromDate ? (req.query.fromDate as string) : '';
    //         const toDate: string = req.query.toDate ? (req.query.toDate as string) : '';
    //         const parentId = req.query.parentId ?  req.query.parentId as string : '';

    
          
    //       let allUserResponse: ApiResponse<any> = new ApiResponse<any>({ path: usersXlPath }, 200, "Success!");
    //       allUserResponse.message = "Success!"
    //       res.json(allUserResponse);
    
    //     } catch (error) {
    //       next(error);
    //     }
    //   };

    return {
        getUserProfile,
        updateUserProfile,
        updateUserProfileImage,
        getUserProfiles,
        getReferredList,
        getUserProfileFromAdmin,
        getReferredListFromAdmin,
        // viewAllUsersXl
    }

}

export default userController;