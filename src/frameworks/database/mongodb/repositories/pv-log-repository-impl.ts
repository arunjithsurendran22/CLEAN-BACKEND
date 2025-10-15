import { Types } from "mongoose";
import PVLOG from "../models/pv-log/pv-log";
import { IPVLog } from "../models/pv-log/pv-log-model";

const pvLogRepositoryImpl = () => {

    /**
     * Create one log
     * @param { IPVLog } promotionWalletEntity 
     */
    const createLog = async (pvLogEntity: IPVLog) => {
        pvLogEntity._id = new Types.ObjectId()
        const newLogEntry = await new PVLOG(pvLogEntity).save();
        return newLogEntry;
    }

    /**
     *Get one log 
     * @param {string} orderId 
     * @returns 
     */
    const findOneLog = async (orderId: string) => {
        const logData = await PVLOG.findOne({ orderId: orderId });
        return logData;
    }

    /**
     * Find total pv credited for a user between two dates
     * @param userId 
     * @param fromDate 
     * @param toDate 
     * @returns 
     */
    const findTotalPV = async (userId: string, fromDate: string, toDate: string) => {
        let from = new Date(fromDate);
        from.setHours(0, 0, 0, 0);
        let to = new Date(toDate);
        to.setHours(23, 59, 59, 999);

        let query = {
            documentStatus: true,
            userId: new Types.ObjectId(userId),
            dateCredited: {
                $gte: from,
                $lte: to
            }
        }

        let data = await PVLOG.aggregate([
            {
                $match: query
            },
            {
                $group: {
                    _id: "$userId", // Grouping by userId
                    totalPVCredited: { $sum: "$PVCredited" } // Summing PVCredited
                }
            }
        ])
        if(data && data.length){
            if(data[0].totalPVCredited){
                return data[0].totalPVCredited
            }else{
                return 0
            }
        }else{
            return 0
        }
    }

    return {
        findOneLog,
        createLog,
        findTotalPV
    }
}

export default pvLogRepositoryImpl;