/**
 * Update ad. entity and save to database
 * @param { any } obj
 * @param { any } adRepository 
 * @returns { AdsEntity }
 */

const updateAdData = async (id: string, obj: any, adRepository: any): Promise<any> => {

    //create update object
    const updateData = {
        name: obj.name,
        contentType: obj.contentType,
        url: obj.url,
        duration: obj.duration,
        archived :obj.archived || false,
        updatedUser: obj.loginUserId,
        updatedAt: new Date()
    }
    //update data and return result
    return await adRepository.updateAd(id, updateData);
};

export default updateAdData