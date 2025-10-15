/**
 * Get all pending and watched ads from repository
 * @param {string} userId
 * @param {any}adsRepository 
 * @returns 
 */
const getAllPendingAndWatchedAds = async (userId: string, adsRepository: any) => {
    //get all pending and watched ads
    let adData = await adsRepository.getPendingAndWatchedAds(userId);
    //partition them into pending and watched
    let partitionData = await partition(adData, (o: any) => o.isViewed);
    //retun result
    return { adsWatched: partitionData[0], adsPending: partitionData[1], countWatched: partitionData[0].length, countPending: partitionData[1].length }
}

//function to partition arrays into two based on condition
const partition = async (arr: any, fn: any) => {
    return await arr.reduce(
        (acc: any, val: any, i: any, arr: any) => {
            acc[fn(val, i, arr) ? 0 : 1].push(val);
            return acc;
        },
        [[], []]
    );
}

export default getAllPendingAndWatchedAds