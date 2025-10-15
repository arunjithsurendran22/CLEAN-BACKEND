import SalesBannerEntity from "../../entities/salses-banner-entity";

const salesBannerRepositoryInit: any = (repository: any): any => {

    const addNewBanner = (bannerEntity: SalesBannerEntity) => {
        return repository.createBanner(bannerEntity);
    }

    const updateBanner = (id :string, updateData :any) => {
        return repository.findAdByIdAndUpdate(id, updateData)
    }

    const removeBanner = (id :string) => {
        return repository.findAdByIdAndRemove(id)
    }

    const getBanners = (pageNumber :string, pageSize :string) => {
        return repository.findAllBanners(pageNumber, pageSize)
    }

    const getBannersForUser = (pageNumber :string, pageSize :string) => {
        return repository.findAllBannersForUser(pageNumber, pageSize)
    }

    return {
        addNewBanner,
        updateBanner,
        removeBanner,
        getBanners,
        getBannersForUser
    }
}

export default salesBannerRepositoryInit;