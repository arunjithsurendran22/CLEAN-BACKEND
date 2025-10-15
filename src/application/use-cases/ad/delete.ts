/**
 * Remove ad. entity from database
 * @param { string } id
 * @param { any } adRepository 
 * @returns { AdsEntity }
 */
const removeAdData = async (id: string, adRepository: any): Promise<any> => {
    return await adRepository.removeAd(id);
};

export default removeAdData;