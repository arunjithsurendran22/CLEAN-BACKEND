import UserNodeEntity from "../../entities/user-node-entity";

const userNodeRepositoryInit: any = (repository: any): any => {

    const findByOrgId = (orgId: string): Promise<UserNodeEntity> => { return repository.findUserNodeByOrgId(orgId); }

    const findByOrgIdAndUpdate = (orgId: string, updateData: any) => { return repository.findUserNodeByOrgIdAndUpdate(orgId, updateData); }

    const findByUserIdAndUpdate = (userId: string, updateData: any) => { return repository.findUserNodeByUserIdAndUpdate(userId, updateData); }

    const updateRevenueLog = (updateData: any) => { return repository.findByOrgIdAndUpdateRevenueLog(updateData); }

    const addNewNode = (userNodeEntity: UserNodeEntity): Promise<UserNodeEntity> => { return repository.createUserNode(userNodeEntity); }

    const updateUserNodeData = (updateData: any) => { return repository.updateUserNodeData(updateData); }

    const findTeamData = (parentId: string, pageNumber :string, pageSize: string, searchTag: string) => { return repository.findTeamData(parentId, pageNumber, pageSize, searchTag)}

    return {
        findByOrgId,
        findByOrgIdAndUpdate,
        addNewNode,
        findByUserIdAndUpdate,
        updateRevenueLog,
        updateUserNodeData,
        findTeamData
    }
}

export default userNodeRepositoryInit;