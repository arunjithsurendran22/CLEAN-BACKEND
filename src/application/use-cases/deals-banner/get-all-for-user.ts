/**
 * Get all banners from repository
 * @param {any}bannerRepository 
 * @returns 
 */
const getAllBannersForUser = async (pageNumber: string, pageSize: string, bannerRepository: any) => {
    return await bannerRepository.getBannersForUser(pageNumber, pageSize);
}

export default getAllBannersForUser