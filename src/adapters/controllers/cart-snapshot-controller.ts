import { Request, Response, NextFunction } from 'express';
import saveSnapShot from '../../application/use-cases/cart-snapshot/create';
import getCartSnapShot from '../../application/use-cases/cart-snapshot/find';
import ERROR from '../../frameworks/web-server/http-error';
import ApiResponse from '../models/api-response';
import CartSnapshotEntity from '../../entities/cart-snapshot-entity';
import CartSnapShotEntity from '../../entities/cart-snapshot-entity';

const cartSnapshotController = (
    cartSnapshotRepositoryInt: any,
    cartSnapshotRepositoryImpl: any,
) => {
    const repository = cartSnapshotRepositoryInt(cartSnapshotRepositoryImpl());

    /**
     * addToCart Snapshot
     * @param {Request} req
     * @param {Response} res
     * @param {NextFunction} next
     */
    const addCartSnapshot = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const data = req.body;

            if (!data.loginUserId) {
                throw new ERROR.AuthenticationError('Unauthorized');
            }

            const newCartSnapshotItem = await saveSnapShot(data, repository);
            const apiResponse: ApiResponse<{ cartSnapshot: CartSnapshotEntity }> = new ApiResponse<{ cartSnapshot: CartSnapshotEntity }>(
                { cartSnapshot: newCartSnapshotItem },
                201,
                'Item added to cart successfully!',
            );
            res.json(apiResponse);
        } catch (error: any) {
            next(error);
        }
    };


    /**
     * getCartByUserId
     * @param {Request} req
     * @param {Response} res
     * @param {NextFunction} next
     */
    const getCartSnapShotByUserId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.body.loginUserId;

            if (!userId) {
                throw new ERROR.AuthenticationError('Unauthorized');
            }
            const cartSnapshot = await getCartSnapShot(userId, repository);
            const apiResponse: ApiResponse<{ cartSnapshot: CartSnapShotEntity; }> = new ApiResponse<{ cartSnapshot: CartSnapShotEntity }>(
                { cartSnapshot },
                200,
                'Success!',
            );
            res.json(apiResponse);
        } catch (error: any) {
            next(error);
        }
    };

    return {
        addCartSnapshot,
        getCartSnapShotByUserId
    };
};

export default cartSnapshotController;
