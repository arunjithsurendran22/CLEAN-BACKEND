import ERROR from "../../../frameworks/web-server/http-error";

const traverseData = async (parentId: string, userNodeRepository: any): Promise<any> => {
    const nodeId = parentId;
    if (!nodeId) throw new ERROR.BadRequestError("Parent Id Required!")
    let visitedNodes: any[] = []

    const nodesVisited = await traverse(nodeId, userNodeRepository, visitedNodes);
    return nodesVisited;
}

const traverse = async (nodeId: string, userNodeRepository: any, visitedNodes: any[]) => {

    const node = await userNodeRepository.findByOrgId(nodeId);
    if (!node) {
        throw new Error('Node not found');
    }

    const leftmostChild = node.leftmostChildId ? await userNodeRepository.findByOrgId(node.leftmostChildId) : null;

    // Traverse children first
    if (leftmostChild) {
        let child = leftmostChild;
        while (child) {
            await traverse(child.orgId, userNodeRepository, visitedNodes);
            child = child.rightSiblingId ? await userNodeRepository.findByOrgId(child.rightSiblingId) : null
        }
    }

    // Visit this node
    visitedNodes.push(node);
    console.log(node.orgId);
    return { team: visitedNodes, memberCount: visitedNodes.length }

}

export default traverseData;
