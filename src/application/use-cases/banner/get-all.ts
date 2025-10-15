/**
 * Get all banners from repository
 * @param {any}bannerRepository 
 * @returns 
 */
const getAllBanners = async (pageNumber: string, pageSize: string, searchTag :string, fromDate: string, toDate: string, archived: string, bannerRepository: any) => {
    return await bannerRepository.getBanners(pageNumber, pageSize, searchTag, fromDate, toDate, archived);
}

export default getAllBanners