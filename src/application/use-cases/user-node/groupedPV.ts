const getGroupedPV = async (userNodeRepository: any): Promise<any> => {
    const nodeId = '1111111111'
    let visitedNodes: any[] = []
  
    const nodesVisited = await traverseAndCalculatePV(nodeId, userNodeRepository, visitedNodes);
    return nodesVisited;
  }
  
  const traverseAndCalculatePV = async (nodeId: string, userNodeRepository: any, visitedNodes: any[]) => {
  
    const node = await userNodeRepository.findByOrgId(nodeId);
    if (!node) {
      throw new Error('Node not found');
    }
  
    let groupedPVForChild = 0;
    const leftmostChild = node.leftmostChildId ? await userNodeRepository.findByOrgId(node.leftmostChildId) : null;
  
    // Traverse children first
    if (leftmostChild) {
      let child = leftmostChild;
      while (child) {
  
        await traverseAndCalculatePV(child.orgId, userNodeRepository, visitedNodes);
  
        child = await userNodeRepository.findByOrgId(child.orgId)
        let selectedPV = (child  ? (!child.leftmostChildId) ? child.PV : child.groupedPV : 0);
        groupedPVForChild += selectedPV;
        child = child.rightSiblingId ? await userNodeRepository.findByOrgId(child.rightSiblingId) : null
      }
    }
  
    // Visit this node;
    console.log(nodeId);
    // todo calculate revenue
    let groupedPV = node.leftmostChildId ? (node.PV + groupedPVForChild) : node.PV;
    
    await userNodeRepository.findByOrgIdAndUpdate(
      nodeId, 
      {
        groupedPV: groupedPV
      })
    // await calculateCommition(nodeId, userNodeRepository);
    visitedNodes.push(node);
    return visitedNodes;
  }

  export default getGroupedPV