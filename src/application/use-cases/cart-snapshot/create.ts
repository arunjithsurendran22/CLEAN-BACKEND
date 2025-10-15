import  CartSnapShotEntity  from "../../../entities/cart-snapshot-entity";

/**
 * Create new chat
 * @param { any } Repository 
 * @returns { CartSnapShotEntity }
 */

const saveSnapShot = async (data: any, cartSnapshotRepository: any): Promise<any> => {

    const cartsnapShot = await cartSnapshotRepository.getCartSanpshotByUserId(data.loginUserId);

    if(cartsnapShot && cartsnapShot._id) {
        await cartSnapshotRepository.removeCartSnapshot(data.loginUserId);
    }

    let cartSnapshotEntity: CartSnapShotEntity = new CartSnapShotEntity(
        null,
        true,
        data.loginUserId,
        data.subTotal,
        data.aramsolDiscountAbsolute,
        data.aramsoleDiscountPercentage,
        data.promocodeApplied,
        data.promocodeDiscountAbsolute,
        data.promocodeDiscountPercentage,
        data.taxIncludedAbsolute,
        data.taxIncludedPercentage,
        data.grandTotal,
        data.loginUserId,
        new Date(),
        null,
        null
    )
    //save to db and return result
    return await cartSnapshotRepository.addCartSnapshot(cartSnapshotEntity);
};

export default saveSnapShot