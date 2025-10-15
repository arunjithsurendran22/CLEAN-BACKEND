const findTeamData = async (parentId: string, pageNumber: string, pageSize: string, searchTag: string, userNodeRepository: any) => {
    return await userNodeRepository.findTeamData(parentId, pageNumber, pageSize, searchTag);
}
export default findTeamData;