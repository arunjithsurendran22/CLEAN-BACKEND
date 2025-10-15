import PVLogEntity from "../../entities/pv-log-entity"

const pvLogRepositoryInit: any = (repository: any): any => {

    const getPVLog = (orderId: string) => {
        return repository.findOneLog(orderId)
    }

    const insertPVLog = (pvLogEntity: PVLogEntity)=> {
        return repository.createLog(pvLogEntity);
    }

    const findTotalPV = (userId: string, fromDate:string, toDate: string) => {
        return repository.findTotalPV(userId, fromDate, toDate)
    }

    return {
        getPVLog,
        insertPVLog,
        findTotalPV
    }
}

export default pvLogRepositoryInit;