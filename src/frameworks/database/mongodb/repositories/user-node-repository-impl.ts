import { Types } from "mongoose";
import USER_NODE from "../models/user-node/user-node";
import { IUserNode } from "../models/user-node/user-node-model";
import REVENUE_LOG from "../models/revenue-log/revenue-log";
import USER from "../models/user/user";

const userNodeRepositoryImpl = () => {

    /**
     * Find user by orgId
     * @param {string} orgId 
     * @returns 
     */
    const findUserNodeByOrgId = async (orgId: string) => {
        const userNodeData = await USER_NODE.findOne({ orgId: orgId })
        return userNodeData
    };

    /**
     * Find user by orgId and update
     * @param {string} orgId 
     * @param {any}updateData 
     * @returns 
     */
    const findUserNodeByOrgIdAndUpdate = async (orgId: string, updateData: any) => {
        const updatedData = await USER_NODE.findOneAndUpdate({ orgId: orgId }, updateData, { new: true });
        return updatedData
    }

    const findUserNodeByUserIdAndUpdate = async (userId: string, updateData: any) => {
        const updatedData = await USER_NODE.findOneAndUpdate({ userId: new Types.ObjectId(userId) }, updateData, { new: true });
        return updatedData
    }

    /**
     * Create new user node
     * @param {IUserNode} userNodeEntity 
     * @returns 
     */
    const createUserNode = async (userNodeEntity: IUserNode) => {
        userNodeEntity._id = new Types.ObjectId()
        const newUserNode = await new USER_NODE(userNodeEntity).save();
        console.log(newUserNode)
        return newUserNode;
    }

    /**
     * 
     * @param updateData 
     * @returns 
     */
    const findByOrgIdAndUpdateRevenueLog = async (updateData: any) => {
        let findRevenueLog = {
            month: updateData.month,
            year: updateData.year,
            orgId: updateData.orgId
        }
        let findOne = await REVENUE_LOG.findOne(findRevenueLog);
        if (findOne && findOne._id) {
            const updatedData = await REVENUE_LOG.findOneAndUpdate(findRevenueLog, updateData, { new: true });
            return updatedData
        } else {
            return await REVENUE_LOG.create(updateData)
        }
    }

    /**
     * 
     * @param updateData 
     * @returns 
     */
    const updateUserNodeData = async (updateData: any) => {
        return await USER_NODE.updateMany({}, updateData)
    }

    const findTeamData = async (parentId: string, pageNumber: string, pageSize: string, searchTag: string) => {

        let page = 1;
        let limit = 10;

        console.log(searchTag)

        if (pageNumber) page = parseInt(pageNumber);
        if (pageSize) limit = parseInt(pageSize);

        const result = await USER.aggregate([
            {
                $match: { orgId: parentId }
            },
            {
                $graphLookup: {
                    from: "cln_users",
                    startWith: "$orgId",
                    connectFromField: "orgId",
                    connectToField: "parentId",
                    as: "descendants",
                    depthField: "depth"            // Optional: include depth information

                }
            },
            //{ $unwind: "$descendants" }, // Flatten descendants

            // { $sort: { "descendants.depth": 1 } }, // Sort by depth in ascending order
            // { $skip: (page - 1) * limit }, // Pagination start
            // { $limit: limit },             // Number of items per page
            // {
            //     $group: {
            //         _id: "$_id",
            //         root: { $first: "$$ROOT" },
            //         descendants: { $push: "$descendants" }
            //     }
            // },
            // {
            //     $project: {
            //         "root.descendants" : 0
            //     }
            // },

            {
                $addFields: {
                    totalDescendants: { $size: "$descendants" } // Add total count of descendants
                }
            },
            {
                $addFields: {
                  filteredDescendants: {
                    $filter: {
                      input: "$descendants",
                      as: "descendant",
                      cond: {
                        $or: [
                          { $regexMatch: { input: "$$descendant.orgId", regex: searchTag, options: "i" } },
                          { $regexMatch: { input: "$$descendant.name", regex: searchTag, options: "i" } },
                          { $regexMatch: { input: "$$descendant.mobileNumber", regex: searchTag, options: "i" } }
                        ]
                      }
                    }
                  }
                }
            },
            {
                $addFields: {
                    sortedDescendants: {
                        $sortArray: { input: "$filteredDescendants", sortBy: { depth: 1, _id: 1 } } // Sort by depth and name
                    }
                }
            },
            {
                $addFields: {
                    paginatedDescendants: {
                        $slice: ["$sortedDescendants", (page - 1) * limit, limit] // Paginate descendants
                    }
                }
            }
            ,
            {
                $project: {
                    descendants: 0,
                    sortedDescendants: 0,
                    filteredDescendants: 0
                }
            }
        ])

        if (result && result.length) {
            return { team: result[0] };
        } else {
            return {}
        }



    }

    return {
        findUserNodeByOrgId,
        findUserNodeByOrgIdAndUpdate,
        createUserNode,
        findUserNodeByUserIdAndUpdate,
        findByOrgIdAndUpdateRevenueLog,
        updateUserNodeData,
        findTeamData
    };
};

export default userNodeRepositoryImpl;