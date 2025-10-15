import AdViewEntity from "../../entities/ads-view-entity";

const adsViewRepositoryInit: any = (repository: any): any => {

    const addNewView = (adViewEntity: AdViewEntity) => {
        return repository.createView(adViewEntity);
    }

    const findOneViewed = (userId:string, adId: string, dateViewed: Date) => {
        return repository.findView(userId, adId, dateViewed)
    }

    const findViewedCount = (userId:string, dateViewed: Date) => {
        return repository.findViewCount(userId, dateViewed)
    }

    return {
        addNewView,
        findOneViewed,
        findViewedCount
    }
}

export default adsViewRepositoryInit;