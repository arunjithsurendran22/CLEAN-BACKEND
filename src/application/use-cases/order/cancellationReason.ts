import { ICancellationReason } from '../../../frameworks/database/mongodb/models/cancellationResons/cancellation-reason-model';

/**
 * Get all cancellation reasons use case
 * @param {any} repositoryInt - The repository interface for managing cancellation reasons
 * @returns {Promise<ICancellationReason[]>}
 */
const getCancellationReasonUseCase = async (repositoryInt: any): Promise<ICancellationReason[]> => {
  return await repositoryInt.getCancellationReason();
};

export default getCancellationReasonUseCase;
