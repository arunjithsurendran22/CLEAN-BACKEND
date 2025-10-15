import SalesBannerEntity from "../../../entities/salses-banner-entity";

/**
 * Create new banner entity and save to database
 * @param { any } obj
 * @param { any } bannerRepository 
 * @returns { AdsEntity }
 */

const createNewBanner = async (obj: any, bannerRepository: any): Promise<any> => {

    //create new banner entity
    const bannerEntity: SalesBannerEntity = new SalesBannerEntity(
        null,
        true,
        obj.tag,
        obj.title,
        obj.startDate,
        obj.endDate,
        obj.showCountDown,
        obj.startingPrice,
        obj.maxDiscountPercentage,
        obj.categoryId ? obj.categoryId : null,
        obj.subcategoryId ? obj.subcategoryId : null,
        obj.productId ? obj.productId : null,
        obj.backgroundImageUrl,
        obj.sortNumber,
        obj.adminId,
        new Date(),
        null,
        new Date()
    )
    //save to db and return result
    return await bannerRepository.addNewBanner(bannerEntity);
};

export default createNewBanner