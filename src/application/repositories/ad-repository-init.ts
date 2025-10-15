import AdsEntity from "../../entities/ads-entity";

const adRepositoryInit: any = (repository: any): any => {

    const addNewAd = (adsEntity: AdsEntity) => {
        return repository.createAd(adsEntity);
    }

    const updateAd = (id :string, updateData :any) => {
        return repository.findAdByIdAndUpdate(id, updateData)
    }

    const removeAd = (id :string) => {
        return repository.findAdByIdAndRemove(id)
    }

    const getAds = (pageNumber :string, pageSize :string, searchTag: string, contentType: string, fromDate :string, toDate: string) => {
        return repository.findAllAds(pageNumber, pageSize, searchTag, contentType, fromDate, toDate)
    }

    const getPendingAndWatchedAds = (userId: string) => {
        return repository.findAllPendingAndWatchedAds(userId);
    }

    const getAdsCount = () => {
        return repository.findCount();
    }

    return {
        addNewAd,
        updateAd,
        removeAd,
        getAds,
        getPendingAndWatchedAds,
        getAdsCount
    }
}

export default adRepositoryInit;