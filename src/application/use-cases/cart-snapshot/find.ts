import CartSnapShotEntity from '../../../entities/cart-snapshot-entity';

/**
 * @param {string} userId - The ID of the user
 * @param {any} cartSnapshotRepositoryInt - The repository interface
 * @returns {Promise<CartSnapShotEntity>}
 */
const getCartSnapShot = async (
  userId: string,
  cartSnapshotRepositoryInt: any,
): Promise<CartSnapShotEntity> => {
  return await cartSnapshotRepositoryInt.getCartSanpshotByUserId(userId);
};

export default getCartSnapShot;