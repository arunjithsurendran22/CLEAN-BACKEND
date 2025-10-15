import AdsEntity from "../../../entities/ads-entity";

/**
 * Create new ad. entity and save to database
 * @param { any } obj
 * @param { any } adRepository 
 * @returns { AdsEntity }
 */

const createNewAd = async (obj: any, adRepository: any): Promise<any> => {

    //create new ad. entity
    const adsEntity: AdsEntity = new AdsEntity(
        null,
        true,
        obj.name,
        obj.contentType,
        obj.url,
        obj.duration,
        obj.archived || false,
        obj.loginUserId || obj.adminId || null,
        new Date(),
        null,
        new Date()
    )
    //save to db and return result
    return await adRepository.addNewAd(adsEntity);
};

export default createNewAd