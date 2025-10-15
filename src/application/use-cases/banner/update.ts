/**
 * Update banner entity and save to database
 * @param { any } obj
 * @param { any } bannerRepository 
 * @returns { BannerEntity }
 */

const updateBannerData = async (id: string, obj: any, bannerRepository: any): Promise<any> => {

    //create update object
    const updateData = {
        title: obj.title,
        categoryId: obj.categoryId ? obj.categoryId : null,
        subcategoryId: obj.subcategoryId ? obj.subcategoryId : null,
        productId: obj.productId ? obj.productId : null,
        bannerImageUrl: obj.bannerImageUrl,
        sortNumber: obj.sortNumber,
        archived: obj.archived || false,
        description: obj.description,
        updatedUser: obj.adminId,
        updatedAt: new Date()
    }
    //update data and return result
    return await bannerRepository.updateBanner(id, updateData);
};

export default updateBannerData