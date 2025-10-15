import BannerEntity from "../../../entities/banner-entity";

/**
 * Create new banner entity and save to database
 * @param { any } obj
 * @param { any } bannerRepository 
 * @returns { AdsEntity }
 */

const createNewBanner = async (obj: any, bannerRepository: any): Promise<any> => {

    //create new banner entity
    const adsEntity: BannerEntity = new BannerEntity(
        null,
        true,
        obj.title,
        obj.categoryId ? obj.categoryId : null,
        obj.subcategoryId ? obj.subcategoryId : null,
        obj.productId ? obj.productId : null,
        obj.bannerImageUrl,
        obj.sortNumber,
        obj.archived || false,
        obj.description || "",
        obj.adminId,
        new Date(),
        null,
        new Date()
    )
    //save to db and return result
    return await bannerRepository.addNewBanner(adsEntity);
};

export default createNewBanner