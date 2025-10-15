import OrderEntity from '../../../entities/order/order-entity';

const getSingleOrderForAdminUseCase = async (id: string, repository: any): Promise<OrderEntity | null> => {
  return await repository.getSingleOrderForAdmin(id);
};

export default getSingleOrderForAdminUseCase;
