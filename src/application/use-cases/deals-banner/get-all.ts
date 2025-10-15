/**
 * Get all banners from repository
 * @param {any}bannerRepository 
 * @returns 
 */
const getAllBanners = async (pageNumber: string, pageSize: string, bannerRepository: any) => {
    return await bannerRepository.getBanners(pageNumber, pageSize);
}

export default getAllBanners