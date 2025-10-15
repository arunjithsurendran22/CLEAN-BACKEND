import PromocodeEntity from '../../../../entities/promocode-entity';
import PROMOCODE from '../../../database/mongodb/models/promocode/promocode';
import { IPromocode } from '../models/promocode/promocode-model';

/**
 * Repository implementation for Promocode
 * @returns {object} - Object containing repository methods
 */
const promocodeRepositoryImpl = () => {
  /******************************************************************** */
  /**
   * Create a new promocode
   * @param {PromocodeEntity} promocodeEntity - The promocode entity to be created
   * @returns {Promise<PromocodeEntity>}
   */
  const createPromocode = async (promocodeEntity: PromocodeEntity): Promise<PromocodeEntity> => {
    const promocode = new PROMOCODE(promocodeEntity);
    return promocode.save();
  };

  /******************************************************************** */
  /**
   * Get all promocodes with pagination and search functionality
   * @param {string} pageNumber - Page number for pagination
   * @param {string} pageSize - Number of items per page
   * @param {string} searchTag - Search term
   * @param {string} type - Type of promocode to filter by
   * @returns {Promise<{ promocodes: PromocodeEntity[], hasNext: boolean }>}
   */
  const getPromocodes = async (
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    type: string,
  ): Promise<{ promocodes: PromocodeEntity[]; hasNext: boolean }> => {
    let skip = 0;
    let limit = 12;
    let hasNext = false;

    if (pageSize) limit = parseInt(pageSize);
    if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

    // Define find query
    let findQuery: any = { documentStatus: true };

    // Apply searchTag for text fields
    if (searchTag) {
      const searchOption = {
        $or: [
          { title: { $regex: searchTag, $options: 'i' } },
          { description: { $regex: searchTag, $options: 'i' } },
          { promocode: { $regex: searchTag, $options: 'i' } },
          { tag: { $regex: searchTag, $options: 'i' } },
        ],
      };
      Object.assign(findQuery, searchOption);

      // Convert searchTag to number for numeric fields
      const numericSearchTag = parseFloat(searchTag);
      if (!isNaN(numericSearchTag)) {
        findQuery.$or.push({ discountPercentage: numericSearchTag });
      }
    }

    // Apply type filter
    const typeValues = ['percentage', 'fixed'];
    if (type && typeValues.includes(type)) {
      findQuery.type = type;
    }

    // Fetch promocodes
    const promocodes = await PROMOCODE.find(findQuery).sort({ createdAt: -1 }).skip(skip).limit(limit).exec();

    if (promocodes.length === limit) {
      const nextPromocodes = await PROMOCODE.find(findQuery)
        .skip(skip + limit)
        .limit(1)
        .exec();
      hasNext = nextPromocodes.length > 0;
    }

    return { promocodes, hasNext };
  };

  const getAllPromocodes = async (
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    adminId: string,
    fromDate: string,
    toDate: string,
    archived: string
  ): Promise<{ promocodes: PromocodeEntity[], count: number,  hasNext: boolean }> => {
    let skip = 0;
    let limit = 12;
    let hasNext = false;

    if (pageSize) limit = parseInt(pageSize);
    if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

    // Define find query
    let findQuery: any = { documentStatus: true };

    // Apply searchTag for text fields
    if (searchTag) {
      const searchOption = {
        $or: [
          { title: { $regex: searchTag, $options: 'i' } },
          { description: { $regex: searchTag, $options: 'i' } },
          { promocode: { $regex: searchTag, $options: 'i' } },
          { tag: { $regex: searchTag, $options: 'i' } },
        ],
      };
      Object.assign(findQuery, searchOption);

      // Convert searchTag to number for numeric fields
      const numericSearchTag = parseFloat(searchTag);
      if (!isNaN(numericSearchTag)) {
        findQuery.$or.push({ discountPercentage: numericSearchTag });
      }
    }

    if (fromDate && toDate) {
      const dateFrom = new Date(fromDate);
      dateFrom.setHours(0, 0, 0, 0);
      const dateTo = new Date(toDate);
      dateTo.setHours(23, 59, 59, 999);

      findQuery.createdAt = {
        $gte: dateFrom,
        $lte: dateTo,
      };

    } else if (fromDate) {
      const dateFrom = new Date(fromDate);
      dateFrom.setHours(0, 0, 0, 0);

      findQuery.createdAt = {
        $gte: dateFrom,
      };

    } else if (toDate) {
      const dateTo = new Date(toDate);
      dateTo.setHours(23, 59, 59, 999);

      findQuery.createdAt = {
        $lte: dateTo,
      };
    }

    if(archived && archived == 'true'){
      findQuery.archived = true
    }else if (archived && archived == 'false') {
      findQuery.archived = false
    }

    const count = await PROMOCODE.countDocuments(findQuery)

    // Fetch promocodes
    const promocodes = await PROMOCODE.find(findQuery).sort({ createdAt: -1 }).skip(skip).limit(limit).exec();

    if (promocodes.length === limit) {
      const nextPromocodes = await PROMOCODE.find(findQuery)
        .skip(skip + limit)
        .limit(1)
        .exec();
      hasNext = nextPromocodes.length > 0;
    }

    return { promocodes, count, hasNext };
  };
  /******************************************************************** */
  /**
   * Get a promocode by ID
   * @param {string} id - The ID of the promocode
   * @returns {Promise<PromocodeEntity>}
   */
  const getSinglePromocode = async (id: string): Promise<PromocodeEntity | null> => {
    return PROMOCODE.findById(id).exec();
  };

  /******************************************************************** */
  /**
   * Get a promocode by promocode
   * @param {string} promocode - The ID of the promocode
   * @returns {Promise<IPromocode>}
   */
  const getPromocode = async (promocode: string): Promise<IPromocode | null> => {
    return PROMOCODE.findOne({ promocode: promocode, documentStatus: true })
  };

  /******************************************************************** */
  /**
   * Update a promocode by ID
   * @param {string} id - The ID of the promocode to be updated
   * @param {Partial<PromocodeEntity>} updates - The updated promocode data
   * @returns {Promise<PromocodeEntity>}
   */
  const updatePromocode = async (id: string, updates: Partial<PromocodeEntity>): Promise<PromocodeEntity | null> => {
    return PROMOCODE.findByIdAndUpdate(id, updates, { new: true }).exec();
  };

  /******************************************************************** */
  /**
   * Delete a promocode by ID
   * @param {string} id - The ID of the promocode to be deleted
   * @returns {Promise<void>}
   */
  const deletePromocode = async (id: string): Promise<PromocodeEntity | null> => {
    return PROMOCODE.findByIdAndDelete(id).exec();
  };

  /******************************************************************** */
  /**
   * Get all promocodes for a specific user with pagination and search functionality
   * @param {string} pageNumber - Page number for pagination
   * @param {string} pageSize - Number of items per page
   * @param {string} searchTag - Search term
   * @param {string} type - Type of promocode to filter by
   * @returns {Promise<{ promocodes: PromocodeEntity[]; hasNext: boolean }>}
   */
  const getUserPromocodes = async (
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    type: string,
  ): Promise<{ promocodes: PromocodeEntity[]; hasNext: boolean }> => {
    return getPromocodes(pageNumber, pageSize, searchTag, type);
  };

  /******************************************************************** */
  /**
   * Search promocodes with pagination and search functionality
   * @param {string} pageNumber - Page number for pagination
   * @param {string} pageSize - Number of items per page
   * @param {string} searchTag - Search term
   * @param {string} type - Type of promocode to filter by
   * @returns {Promise<{ promocodes: PromocodeEntity[]; hasNext: boolean }>}
   */
  const searchPromocodes = async (
    pageNumber: string,
    pageSize: string,
    searchTag: string,
    type: string,
  ): Promise<{ promocodes: PromocodeEntity[]; hasNext: boolean }> => {
    return getPromocodes(pageNumber, pageSize, searchTag, type);
  };
/**
 * Get all promocodes for the home page
 * @returns {Promise<{ promocodes: PromocodeEntity[] }>}
 */
const getPromocodesHomePage = async (): Promise<{ promocodes: PromocodeEntity[] }> => {
  // Define find query
  const findQuery: any = { homePageListing: true };

  // Fetch promocodes
  const promocodes = await PROMOCODE.find(findQuery).sort({ createdAt: -1 }).exec();

  // Return the data in the expected format
  return { promocodes };
};


  /**
   * Claim promocode
   * @param {number} totalAmount
   * @param {string} promocode
   * @returns {Promise<{ promocode: IPromocode; discountAmount: number }>}
   */
  const claimePromocode = async (code: string, totalAmount: number): Promise<{ promocode: IPromocode; discountAmount: number }> => {
    // Validate the promocodeId

    console.log('Received promocodeId:', code);

    console.log('totalAmount', totalAmount);


    const promocode = await PROMOCODE.findOne({ promocode: code });

    if (!promocode) {
      throw new Error('Promocode not found');
    } else {

      // if (promocode.capacity <= promocode.claimedCount) {
      //   throw new Error('Promocode capacity reached');
      // }

      const discountAmount = (totalAmount * promocode.discountPercentage) / 100;

      console.log('discountAmount', discountAmount);

      if (discountAmount > promocode.upToAmount) {
        return { promocode, discountAmount: promocode.upToAmount };
      } else {
        return { promocode, discountAmount };
      }
    }

  };

  return {
    createPromocode,
    getPromocodes,
    getSinglePromocode,
    updatePromocode,
    deletePromocode,
    getUserPromocodes,
    searchPromocodes,
    getPromocodesHomePage,
    claimePromocode,
    getPromocode,
    getAllPromocodes
  };
};

export default promocodeRepositoryImpl;
