import PromocodeEntity from '../../../entities/promocode-entity';

/**
 * Claim promocode
 * @param {string} userId
 * @param {number} totalAmount
 * @param {string} promocodeId
 * @param {any} promocodeRepositoryInt
 * @returns {Promise<{ promocode: PromocodeEntity; discountAmount: number }>}
 */
const claimePromocodeUseCase = async (
  userId: string,
  totalAmount: number,
  promocode: string,
  promocodeRepositoryInt: any,
  promocodeClaimRespositoryInt: any,
): Promise<{ promocode: PromocodeEntity; discountAmount: number }> => {
  const alreadyClaimed = await promocodeClaimRespositoryInt.checkPromocodeAlredyClaim(promocode, userId);
  if (alreadyClaimed) {
    throw new Error('Promocode already claimed!');
  }

  return await promocodeRepositoryInt.claimePromocode(promocode, totalAmount);
};

export default claimePromocodeUseCase;
