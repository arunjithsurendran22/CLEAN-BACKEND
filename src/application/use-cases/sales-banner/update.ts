/**
 * Update banner entity and save to database
 * @param { any } obj
 * @param { any } bannerRepository 
 * @returns { SalesBannerEntity }
 */

const updateBannerData = async (id: string, obj: any, bannerRepository: any): Promise<any> => {

    //create update object
    const updateData = {
        tag: obj.tag,
        title: obj.title,
        startDate: obj.startDate,
        endDate: obj.endDate,
        showCountDown: obj.showCountDown,
        startingPrice: obj.startingPrice,
        maxDiscountPercentage: obj.maxDiscountPercentage,
        categoryId: obj.categoryId ? obj.categoryId : null,
        subcategoryId: obj.subcategoryId ? obj.subcategoryId : null,
        productId: obj.productId ? obj.productId : null,
        backgroundImageUrl: obj.backgroundImageUrl,
        sortNumber: obj.sortNumber,
        updatedUser: obj.adminId,
        updatedAt: new Date()
    }
    //update data and return result
    return await bannerRepository.updateBanner(id, updateData);
};

export default updateBannerData