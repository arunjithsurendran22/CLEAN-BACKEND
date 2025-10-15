import OrderEntity from '../../../entities/order/order-entity';

const getSingleByOrderIdUseCase = async (orderId: string, repository: any): Promise<OrderEntity | null> => {
  return await repository.findByOrderId(orderId);
};



export default getSingleByOrderIdUseCase;
