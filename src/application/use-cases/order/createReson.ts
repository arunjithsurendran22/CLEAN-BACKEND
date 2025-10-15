import { Types } from 'mongoose';
import CancellationReasonEntity from '../../../entities/order/cancellation-reason-entity'; 

/**
 * Add a new cancellation reason
 * @param {CancellationReasonRequest} reasonData - The data for the cancellation reason
 * @param {Types.ObjectId} adminId - The ID of the admin adding the reason
 * @param {any} reasonRepositoryInt - The repository interface for managing cancellation reasons
 * @returns {Promise<CancellationReasonEntity>}
 */
const addCancellationReasonUseCase = async (reasonData: string, adminId: string, reasonRepositoryInt: any): Promise<any> => {
  const cancellationReasonEntity: any = new CancellationReasonEntity(
    new Types.ObjectId(),
    true,
    reasonData,
    new Types.ObjectId(adminId),
    new Date(),
    new Types.ObjectId(adminId),
    new Date(),
  );

  return await reasonRepositoryInt.addCancellationReason(cancellationReasonEntity);
};

export default addCancellationReasonUseCase;
