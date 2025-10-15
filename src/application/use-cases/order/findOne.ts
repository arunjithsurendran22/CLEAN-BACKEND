import OrderEntity from '../../../entities/order/order-entity';

const getSingleOrderUseCase = async (id: string, repository: any): Promise<OrderEntity | null> => {
  return await repository.getSingleOrder(id);
};

export default getSingleOrderUseCase;
