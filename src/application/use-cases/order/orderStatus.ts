import PVLogEntity from "../../../entities/pv-log-entity";

/**
 * Cancel an order use case
 * @param {string} orderId - The ID of the order to be canceled
 * @param {any} orderRepositoryInt - The order repository interface
 * @returns {Promise<OrderEntity>}
 */
const updateOrderStatusUseCase = async (orderId: string, status: string, orderRepositoryInt: any, userRepositoryInit: any, userNodeRepositoryInit: any, pvLogRepositoryInit :any): Promise<any> => {
  let updatedOrder =  await orderRepositoryInt.updateOrderStatus(orderId, status);
  if(updatedOrder && updatedOrder.orderStatus == 'delivered'){
    await updateUserPv(orderId, orderRepositoryInt, userRepositoryInit, userNodeRepositoryInit, pvLogRepositoryInit);
  }
  return updatedOrder
};

const updateUserPv = async (orderId: string, orderRepositoryInt: any, userRepositoryInit: any, userNodeRepositoryInit: any, pvLogRepositoryInit: any) => {

  let orderData = await orderRepositoryInt.getSingleOrderById(orderId);
  if(orderData && orderData._id){
    let PVCredited: boolean = !!await pvLogRepositoryInit.getPVLog(orderData.orderId);
    if(!PVCredited){
      let pvAdded = Math.floor(orderData.subTotal/30);
      const updateData = { $inc: { PV: pvAdded, groupedPV: pvAdded } };
      await userRepositoryInit.updateUser(orderData.userId, updateData);
      await userNodeRepositoryInit.findByUserIdAndUpdate(orderData.userId, updateData);
      await savePVLog(orderData.userId, orderData.orderId, pvAdded, pvLogRepositoryInit)
      }
    
  }
}

const savePVLog = async (userId: string, orderId: string, pvAdded: number, pvLogRepositoryInit:any) => {

  let pvLogEntity: PVLogEntity = new PVLogEntity(
    null,
    true,
    userId,
    orderId,
    new Date(),
    pvAdded,
    userId,
    new Date(),
    null,
    null
  )

  return await pvLogRepositoryInit.insertPVLog(pvLogEntity)
}

export default updateOrderStatusUseCase;
