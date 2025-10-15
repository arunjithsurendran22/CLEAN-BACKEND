import { Types } from 'mongoose';
import CART_SNAPSHOT from '../models/cart-snapshot/cart-snapshot';
import { ICartSnapshot } from '../models/cart-snapshot/cart-snapshot.model';

/**
 * Repository implementation for Cart
 * @returns {object} - Object containing repository methods
 */
const cartSnapshotRepositoryImpl = () => {
    /**
     * Add a new item to the cart
     * @param {CartSnapshotEntity} cartSnapshotEntity - The cart entity to be added
     * @returns {Promise<CartSnapshotEntity>}
     */
    const createCartSnapshot = async (cartSnapshotEntity: ICartSnapshot): Promise<ICartSnapshot> => {
        cartSnapshotEntity._id = new Types.ObjectId();
        const cart = new CART_SNAPSHOT(cartSnapshotEntity).save();
        return cart;
    }

    /**
    * Get all cart items for a specific user
    * @param {string} pageNumber - The page number
    * @param {string} pageSize - The page size
    * @param {string} contentType - Content type to filter by
    * @param {string} userId - The ID of the user
    * @returns {Promise<{ cartItems: CartEntity[], hasNext: boolean }>}
    */
    const getCartSnapshotByUserId = async (
        userId: string,
    ): Promise<ICartSnapshot | null> => {

        // Define find query
        let findQuery: any = {
            userId: new Types.ObjectId(userId),
            documentStatus: true
        };

        // Fetch cart items
        const cartSnapshot = await CART_SNAPSHOT.findOne(findQuery).exec();
        return cartSnapshot;
    };

    const removeCartSnapshotByUserId = async (
        userId: string
    ) => {
        return await CART_SNAPSHOT.deleteMany({userId: new Types.ObjectId(userId)})
    }

    return {
        createCartSnapshot,
        getCartSnapshotByUserId,
        removeCartSnapshotByUserId
    }
}

export default cartSnapshotRepositoryImpl;