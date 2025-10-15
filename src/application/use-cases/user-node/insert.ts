import ERROR from "../../../frameworks/web-server/http-error";
import UserNodeEntity from "../../../entities/user-node-entity";

/**
 * Create new ad. entity and save to database
 * @param { string } userId
 * @param { string } parentId 
 * @param { string } orgId 
 * @param { any } userNodeRepository
 */
const insertNewNode = async (userId: string, parentId: string, orgId: string, userNodeRepository: any): Promise<any> => {

    // console.log(userId, parentId, orgId)

    // Find duplicate node
    const currentNode = await getByOrgId(orgId, userNodeRepository);
    if (currentNode && currentNode._id) throw new ERROR.UserExistsError("Id already exists!");

    // Find the parent node
    const parentNode = await getByOrgId(parentId, userNodeRepository);
    // console.log(parentNode)

    //Check parent exists
    if (!parentNode) throw new ERROR.NotFoundError('Parent node not found');

    let promises = [];

    // Update the parent node
    if (!parentNode.leftmostChildId) {
        promises.push(userNodeRepository.findByOrgIdAndUpdate(parentNode.orgId, { leftmostChildId: orgId }));
    } else {
        //get leftmost child
        let current = await getByOrgId(parentNode.leftmostChildId, userNodeRepository);
        //iterate through its right siblings until rightmost sibling is reached
        while (current.rightSiblingId) {
            current = await getByOrgId(current.rightSiblingId, userNodeRepository);
        }
        promises.push(userNodeRepository.findByOrgIdAndUpdate(current.orgId, { rightSiblingId: orgId }));
    }
    //create new node
    const newUserNode = await createUserNode(userId, parentId, orgId, userNodeRepository)
    //update node connections
    await Promise.all(promises);
    console.log('Node inserted successfully');
    //return node data
    return newUserNode;
};

/**
 * Get node details by orgId
 * @param { string } orgId 
 * @param userNodeRepository 
 * @returns 
 */
const getByOrgId = async (orgId: string, userNodeRepository: any) => {
    return await userNodeRepository.findByOrgId(orgId);
}

/**
 * Create new node entity and save to  database
 * @param {string} userId 
 * @param { string } parentId 
 * @param { string } orgId 
 * @param userNodeRepository 
 * @returns 
 */
const createUserNode = async (userId: string, parentId: string, orgId: string, userNodeRepository: any) => {
    //create new node. entity
    const userNodeEntity: UserNodeEntity = new UserNodeEntity(
        null,
        true,
        userId,
        orgId,
        parentId,
        null, // leftmostchildId
        null, // rightSiblingId
        0,//pv
        0,//grouped pv
        0,//grouped deduction for parent
        0,//individual income
        0,//revenue
        userId,
        new Date(),
        null,
        null
    );
    //save to db and return result
    return await userNodeRepository.addNewNode(userNodeEntity);
}

export default insertNewNode