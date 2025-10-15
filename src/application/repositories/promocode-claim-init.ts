import PromocodeEntity from '../../entities/promocode-claim-entity';
import PromocodeClaimEntity from '../../entities/promocode-claim-entity';

const promocodeClaimRepositoryInt = (repository: any) => {
  /**
   * Create a new promocode claim
   * @param {PromocodeClaimEntity} promocodeClaimEntity - The promocode claim entity to be added
   * @returns {Promise<PromocodeClaimEntity>}
   */
  const createPromocodeClaim = (promocodeClaimEntity: PromocodeClaimEntity): Promise<PromocodeClaimEntity> => {
    return repository.createPromocodeClaim(promocodeClaimEntity);
  };

  /**
   * get promocode
   * @param {string} promocodeId - The ID of the order
   * @returns {Promise<PromocodeEntity | null>}
   */
  const findPromocodeById = (promocodeId: string): Promise<PromocodeEntity | null> => {
    return repository.findPromocodeById(promocodeId);
  };

  /**
   * update promocode claim count
   * @param {string} promocodeId - The ID of the order
   * @returns {Promise<PromocodeEntity | null>}
   */
  const updatePromocodeClaimCount = (promocodeId: string): Promise<PromocodeEntity | null> => {
    return repository.updatePromocodeClaimCount(promocodeId);
  };

  /**
   * check promocode alredy claim user
   * @param {string} promocodeId - The ID of the order
   * @param {string} userId
   * @returns {Promise<PromocodeEntity | null>}
   */
  const checkPromocodeAlredyClaim = (promocodeId: string, userId: string): Promise<PromocodeEntity | null> => {
    return repository.checkPromocodeAlredyClaim(promocodeId, userId);
  };
  return {
    createPromocodeClaim,
    findPromocodeById,
    updatePromocodeClaimCount,
    checkPromocodeAlredyClaim,
  };
};

export default promocodeClaimRepositoryInt;
