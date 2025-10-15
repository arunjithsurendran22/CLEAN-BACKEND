/**
 * Remove banner entity from database
 * @param { string } id
 * @param { any } bannerRepository 
 * @returns { DealsBannerEntity }
 */
const removeBannerData = async (id: string, bannerRepository: any): Promise<any> => {
    return await bannerRepository.removeBanner(id);
};

export default removeBannerData;