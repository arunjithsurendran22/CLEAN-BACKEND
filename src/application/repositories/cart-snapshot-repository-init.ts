import CartSnapshotEntity from '../../entities/cart-snapshot-entity';

const cartSnapshotRepositoryInt = (repository: any) => {

  /**
   * Add a new item to the cart snapshot
   * @param {CartSnapshotEntity} cartSnapshotEntity - The cart entity to be added
   * @returns {Promise<CartSnapshotEntity>}
   */
  const addCartSnapshot = (cartSnapshotEntity: CartSnapshotEntity): Promise<CartSnapshotEntity> => {
    return repository.createCartSnapshot(cartSnapshotEntity);
  };

  const getCartSanpshotByUserId = (
    userId: string,
  ): Promise<CartSnapshotEntity> => {
    return repository.getCartSnapshotByUserId(userId);
  };

  const removeCartSnapshot = (userId: string) => {
    return repository.removeCartSnapshotByUserId(userId);
  }

  return {
    addCartSnapshot,
    getCartSanpshotByUserId,
    removeCartSnapshot
  }
}

export default cartSnapshotRepositoryInt