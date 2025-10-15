import PromocodeEntity from '../../entities/promocode-entity';

const promocodeRepositoryInt = (repository: any) => {
  /**
   * Add a new promocode
   * @param {PromocodeEntity} promocodeEntity - The promocode entity to be added
   * @returns {Promise<PromocodeEntity>}
   */
  const createPromocode = (promocodeEntity: PromocodeEntity): Promise<PromocodeEntity> => {
    return repository.createPromocode(promocodeEntity);
  };

  /**
   * Get promocode by ID
   * @param {string} id - The ID of the promocode
   * @returns {Promise<PromocodeEntity>}
   */
  const getPromocodeById = (id: string): Promise<PromocodeEntity> => {
    return repository.getPromocodeById(id);
  };

  const findPromocode = (promocode: string): Promise<PromocodeEntity> => {
    return repository.getPromocode(promocode);
  };

  /**
   * Update an existing promocode
   * @param {string} id - The ID of the promocode to be updated
   * @param {Partial<PromocodeEntity>} promocodeUpdates - The updates to be applied
   * @returns {Promise<PromocodeEntity>}
   */
  const updatePromocode = (id: string, promocodeUpdates: Partial<PromocodeEntity>): Promise<PromocodeEntity> => {
    return repository.updatePromocode(id, promocodeUpdates);
  };

  /**
   * Delete a promocode by ID
   * @param {string} id - The ID of the promocode to be deleted
   * @returns {Promise<void>}
   */
  const deletePromocode = (id: string): Promise<void> => {
    return repository.deletePromocode(id);
  };

  /**
   * Get all promocodes for a specific user
   * @param {string} userId - The ID of the user
   * @returns {Promise<PromocodeEntity[]>}
   */
  const getPromocodes = (userId: string): Promise<PromocodeEntity[]> => {
    return repository.getPromocodes(userId);
  };

  const getAllPromocodes = (
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    adminId: string,
    fromDate: string,
    toDate: string,
    archived: string): Promise<any> => {
    return repository.getAllPromocodes(
      pageNumber,
      pageSize,
      searchTag,
      adminId,
      fromDate,
      toDate,
      archived);
  };

  /**
   * Get a single promocode by ID
   * @param {string} id - The ID of the promocode
   * @returns {Promise<PromocodeEntity | null>}
   */
  const getSinglePromocode = (id: string): Promise<PromocodeEntity | null> => {
    return repository.getSinglePromocode(id);
  };

  /**
   * Get all promocodes for
   * @returns {Promise<PromocodeEntity[]>}
   */
  const getPromocodesHomePage = (): Promise<PromocodeEntity[]> => {
    return repository.getPromocodesHomePage();
  };

  /**
   * claime promocode
   * @param {string} promocode
   * @param {number} totalAmount
   * @returns {Promise<PromocodeEntity | null>}
   */
  const claimePromocode = (promocode: string, totalAmount: number): Promise<PromocodeEntity | null> => {
    return repository.claimePromocode(promocode, totalAmount);
  };

  return {
    createPromocode,
    getPromocodeById,
    updatePromocode,
    deletePromocode,
    getPromocodes,
    getSinglePromocode,
    getPromocodesHomePage,
    claimePromocode,
    findPromocode,
    getAllPromocodes
  };
};

export default promocodeRepositoryInt;
