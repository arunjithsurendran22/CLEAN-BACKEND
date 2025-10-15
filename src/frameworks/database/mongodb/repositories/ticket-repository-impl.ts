import { Types } from "mongoose";
import TICKET from "../models/ticket/ticket";
import { ITicket } from '../models/ticket/ticket-model';

const ticketRepositoryImpl = () => {

    /**
     * Create New Ticket
     * @param {ITicket} ticketEntity 
     */
    const createTicket = async (ticketEntity: ITicket) => {
        ticketEntity._id = new Types.ObjectId()
        const newTicketAccount = await new TICKET(ticketEntity).save();
        return newTicketAccount;
    }

    /**
     * Update Ticket Details
     * @param { string } id 
     * @param { any} updateData 
     * @returns 
     */
    const findTicketByIdAndUpdate = async (id: string, updateData: any) => {
        return await TICKET.findOneAndUpdate({ ticketId: id }, updateData, { new: true })
    }

    /**
     * Remove  ticket
     * @param { string } id 
     * @returns 
     */
    const findTicketByIdAndRemove = async (id: string) => {
        let updateData = {
            documentStatus: false
        }
        return await TICKET.updateOne({ ticketId: id }, updateData, { new: true })
    }

    /**
     * Get all tickets with filters
     * @param { string } pageNumber 
     * @param { string } pageSize 
     * @param { string } userId 
     * @returns 
     */

    const findAllTickets = async (pageNumber: string, pageSize: string, userId: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        if (userId) {
            findQuery.userId = new Types.ObjectId(userId)
        }

        const count = await TICKET.countDocuments(findQuery);
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const tickets = await TICKET.find(
            findQuery,
        ).sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        if (count > skip + limit) hasNext = true;

        return { tickets, hasNext };
    }

    /**
     * Get all tickets with filters
     * @param { string } pageNumber 
     * @param { string } pageSize 
     * @param { string } userId 
     * @param { string } searchTag 
     * @param { string } fromDate
     * @param { string } toDate 
     * @returns 
     */

    const findAllTicketsAdmin = async (pageNumber: string, pageSize: string, userId: string, searchTag: string, fromDate: string, toDate: string, status: string) => {
        let skip = 0;
        let limit = 12;
        let hasNext = false;

        if (pageSize) limit = parseInt(pageSize);
        if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

        //define find query
        let findQuery: any = {
            documentStatus: true,
        };

        if (userId) {
            findQuery.userId = new Types.ObjectId(userId)
        }

        const lookUpUser = {
            $lookup: {
                from: 'cln_users',
                let: { userId: '$userId' },
                pipeline: [{ $match: { $expr: { $eq: ['$_id', '$$userId'] } } }],
                as: 'userDetails',
            },
        };

        const unWindUser = {
            $unwind: '$userDetails',
        };

        let searchQuery: any = {
            documentStatus: true,
        };

        if (searchTag) {
            searchQuery = {
                $or: [
                    { 'ticketId': { $regex: searchTag, $options: 'i' } },
                    { 'userDetails.name': { $regex: searchTag, $options: 'i' } },
                    { 'userDetails.email': { $regex: searchTag, $options: 'i' } },
                    { 'userDetails.mobileNumber': { $regex: searchTag, $options: 'i' } },
                ],
            };
        }

        if (status) {
            findQuery.ticketStatus = status;
        }

        if (fromDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);

            findQuery.createdAt = {
                $gte: dateFrom,
            };
        }

        if (toDate) {
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.createdAt = {
                $lte: dateTo,
            };
        }

        if (fromDate && toDate) {
            const dateFrom = new Date(fromDate);
            dateFrom.setHours(0, 0, 0, 0);
            const dateTo = new Date(toDate);
            dateTo.setHours(23, 59, 59, 999);

            findQuery.createdAt = {
                $gte: dateFrom,
                $lte: dateTo,
            };
        }

        let projection = {
            $project: {
                "_id": 1,
                "ticketCategoryId": 1,
                "ticketCategory": 1,
                "ticketStatus": 1,
                "closedOn": 1,
                "createdUser": 1,
                "createdAt": 1,
                "userId": 1,
                "ticketId": 1,
                "raisedOn": 1,
                "userDetails": {
                    "_id": 1,
                    "name": 1,
                    "countryCode": 1,
                    "mobileNumber": 1,
                    "profileImageUrl": 1,
                    "email": 1
                }
            }
        }

        const count = await TICKET.countDocuments({ ...findQuery, ...searchQuery });
        //update limit parameter if no limit provided
        if (!limit) limit = count;

        const tickets = await TICKET.aggregate([
            { $match: findQuery },
            lookUpUser,
            unWindUser,
            { $match: searchQuery },
            projection,
            { $sort: { createdAt: -1 } },
            { $skip: skip },
            { $limit: limit },
        ]);

        if (count > skip + limit) hasNext = true;

        return { tickets, count, hasNext };
    }

    /**
     *Get one ticket 
     * @param {string} id 
     * @returns 
     */
    const findTicketById = async (id: string) => {
        return await TICKET.findOne({ ticketId: id });
    }

    /**
     * Get all tickets with filters
     * @param { string } pageNumber 
     * @param { string } pageSize 
     * @param { string } userId 
     * @param { string } searchTag 
     * @param { string } fromDate
     * @param { string } toDate 
     * @returns 
     */

    const findTicketByIdAdmin = async (id: string) => {


        //define find query
        let findQuery: any = {
            documentStatus: true,
            ticketId: id
        };


        const lookUpUser = {
            $lookup: {
                from: 'cln_users',
                let: { userId: '$userId' },
                pipeline: [{ $match: { $expr: { $eq: ['$_id', '$$userId'] } } }],
                as: 'userDetails',
            },
        };

        const unWindUser = {
            $unwind: '$userDetails',
        };

        let projection = {
            $project: {
                "_id": 1,
                "ticketCategoryId": 1,
                "ticketCategory": 1,
                "ticketStatus": 1,
                "closedOn": 1,
                "createdUser": 1,
                "createdAt": 1,
                "userId": 1,
                "ticketId": 1,
                "raisedOn": 1,
                "userDetails": {
                    "_id": 1,
                    "name": 1,
                    "countryCode": 1,
                    "mobileNumber": 1,
                    "profileImageUrl": 1,
                    "email": 1
                }
            }
        }


        const tickets = await TICKET.aggregate([
            { $match: findQuery },
            lookUpUser,
            unWindUser,
            projection,
        ]);

        if (tickets && tickets.length) {
            return tickets[0]
        } else {
            return {}
        }
    }


    return {
        createTicket,
        findTicketByIdAndUpdate,
        findTicketByIdAndRemove,
        findAllTickets,
        findTicketById,
        findAllTicketsAdmin,
        findTicketByIdAdmin
    }
}

export default ticketRepositoryImpl;