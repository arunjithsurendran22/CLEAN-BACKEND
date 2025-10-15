/**
 * Get all available ads from repository
 * @param {any}adsRepository 
 * @returns 
 */
const getAllAds = async (pageNumber: string, pageSize: string, searchTag: string, contentType :string, fromDate: string, toDate: string, adsRepository: any) => {
    return await adsRepository.getAds(pageNumber, pageSize, searchTag, contentType,  fromDate, toDate);
}

export default getAllAds