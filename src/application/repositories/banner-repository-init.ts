import BannerEntity from "../../entities/banner-entity";

const bannerRepositoryInit: any = (repository: any): any => {

    const addNewBanner = (bannerEntity: BannerEntity) => {
        return repository.createBanner(bannerEntity);
    }

    const updateBanner = (id :string, updateData :any) => {
        return repository.findAdByIdAndUpdate(id, updateData)
    }

    const removeBanner = (id :string) => {
        return repository.findAdByIdAndRemove(id)
    }

    const getBanners = (pageNumber :string, pageSize :string, searchTag: string, fromDate: string, toDate: string, archived: boolean) => {
        return repository.findAllBanners(pageNumber, pageSize, searchTag, fromDate, toDate, archived)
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

export default bannerRepositoryInit;