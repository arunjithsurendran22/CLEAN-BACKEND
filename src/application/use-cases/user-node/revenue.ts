
// const getRevenue = async (userNodeRepository: any): Promise<any> => {
//     const nodeId = '1111111111'
//     let visitedNodes: any[] = []

//     const nodesVisited = await traverseAndCalculateRevenue(nodeId, userNodeRepository, visitedNodes);
//     return nodesVisited;
// }

// const traverseAndCalculateRevenue = async (nodeId: string, userNodeRepository: any, visitedNodes: any[]) => {

//     const node = await userNodeRepository.findByOrgId(nodeId);
//     if (!node) {
//       throw new Error('Node not found');
//     }

//     const leftmostChild = node.leftmostChildId ? await userNodeRepository.findByOrgId(node.leftmostChildId) : null;

//     // Traverse children first
//     if (leftmostChild) {
//       let child = leftmostChild;
//       while (child) {
//         await traverseAndCalculateRevenue(child.orgId, userNodeRepository, visitedNodes);
//         child = child.rightSiblingId ? await userNodeRepository.findByOrgId(child.rightSiblingId) : null
//       }
//     }

//     // Visit this node
//     visitedNodes.push(node);
//     //todo calculate revenue
//     // console.log(node.orgId);

//     return visitedNodes

// }

// export default getRevenue;



const getRevenue = async (userNodeRepository: any): Promise<any> => {
  const nodeId = '1111111111'
  let visitedNodes: any[] = []

  const nodesVisited = await traverseAndCalculateRevenue(nodeId, userNodeRepository, visitedNodes);
  return nodesVisited;
}

const traverseAndCalculateRevenue = async (nodeId: string, userNodeRepository: any, visitedNodes: any[]) => {

  const node = await userNodeRepository.findByOrgId(nodeId);
  if (!node) {
    throw new Error('Node not found');
  }

  let groupedPVForChild = 0,
    groupedDeductionChild = 0;
  const leftmostChild = node.leftmostChildId ? await userNodeRepository.findByOrgId(node.leftmostChildId) : null;

  // Traverse children first
  if (leftmostChild) {
    let child = leftmostChild;
    while (child) {

      await traverseAndCalculateRevenue(child.orgId, userNodeRepository, visitedNodes);

      child = await userNodeRepository.findByOrgId(child.orgId)
      let selectedPV = (child  ? (!child.leftmostChildId) ? child.PV : child.groupedPV : 0);
      groupedPVForChild += selectedPV;
      groupedDeductionChild += (child ? (!child.leftmostChildId)? await getPVAmount(child.PV) : child.groupedDeductionForParent : 0)
      child = child.rightSiblingId ? await userNodeRepository.findByOrgId(child.rightSiblingId) : null
    }
  }

  // Visit this node;
  console.log(nodeId);
  // todo calculate revenue
  let groupedPV = node.leftmostChildId ? (node.PV + groupedPVForChild) : node.PV;
  let groupedSlabPercentage = await getPVSlabPercentage(groupedPV);
  let groupedSum = await getPVAmount(groupedPV);
  let groupedDeductionForParent = groupedSum + groupedDeductionChild;
  let individualIncome = node.leftmostChildId ? (node.PV * 30 * (groupedSlabPercentage / 100)): 0;

  let revenue = ((groupedSum - groupedDeductionChild) + individualIncome );

  await userNodeRepository.findByOrgIdAndUpdate(
    nodeId, 
    {
      groupedPV: groupedPV, 
      groupedDeductionForParent: groupedDeductionForParent,
      individualIncome: individualIncome,
      revenue: revenue
    })
  // await calculateCommition(nodeId, userNodeRepository);
  visitedNodes.push(node);
  return visitedNodes;

}

const getPVAmount = async (pv: number) => {
  const pvSlabPercentage = await getPVSlabPercentage(pv);
  return (pv * 30 * (pvSlabPercentage / 100));
}

const getPVSlabPercentage = async (pv: number) => {

  let slabPercentage = 0;

  switch (true) {
    case (pv >= 100 && pv < 500):
      slabPercentage = 3;
      break;
    case (pv >= 500 && pv < 1000):
      slabPercentage = 6;
      break;
    case (pv >= 1000 && pv < 2000):
      slabPercentage = 9;
      break;
    case (pv >= 2000 && pv < 4000):
      slabPercentage = 12;
      break;
    case (pv >= 4000 && pv < 7000):
      slabPercentage = 15;
      break;
    case (pv >= 7000 && pv < 10000):
      slabPercentage = 18;
      break;
    case (pv >= 10000):
      slabPercentage = 21;
      break;
    default:
      break;
  }
  return slabPercentage;
}

// const calculateCommition = async (nodeId: string, userNodeRepository: any) => {
//   const node = await userNodeRepository.findByOrgId(nodeId);

//   let groupedPVForChild = 0,
//     groupedDeductionChild = 0

//   const leftmostChild = node.leftmostChildId ? await userNodeRepository.findByOrgId(node.leftmostChildId) : null;

//   // Traverse children first
//   if (leftmostChild) {
//     let child = leftmostChild;
//     let royaltyGroup = [] , sideGroup = [];
//     while (child) {
//       (child.groupedPV >= 10000) ? royaltyGroup.push(child) : sideGroup.push(child);
//       groupedDeductionChild += (child ? (!child.leftmostChildId)? await getPVAmount(child.PV) : child.groupedDeductionForParent : 0)
//       child = child.rightSiblingId ? await userNodeRepository.findByOrgId(child.rightSiblingId) : null
//     }
//   }
// }

export default getRevenue;
