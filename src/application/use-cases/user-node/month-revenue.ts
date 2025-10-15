const getMonthRevenue = async (month: number, year: number, userNodeRepository: any, pvLogRepository: any): Promise<any> => {
    const nodeId = '1111111111'
    let visitedNodes: any[] = []

    let { fromDate, toDate } = getMonthStartAndEndDates(month, year)
    console.log(fromDate, toDate)

    const nodesVisited = await traverseAndCalculateRevenue(nodeId, month, year, fromDate, toDate, userNodeRepository, pvLogRepository, visitedNodes);
    await userNodeRepository.updateUserNodeData(
        {
            groupedPV: 0,
            groupedDeductionForParent: 0,
            individualIncome: 0,
            revenue: 0
        })
    return nodesVisited;
}

function getMonthStartAndEndDates(month: number, year: number) {
    // Ensure month is 1-based (1 for January, 2 for February, etc.)
    const fromDate = new Date(year, month - 1, 1); // First day of the month
    const toDate = new Date(year, month, 0); // Last day of the month

    const formatDate = (date: Date) =>
        date.toLocaleDateString('en-CA'); // en-CA gives ISO format (YYYY-MM-DD)

    return {
        fromDate: formatDate(fromDate),
        toDate: formatDate(toDate)
    };
}

const traverseAndCalculateRevenue = async (nodeId: string, month: number, year: number, fromDate: string, toDate: string, userNodeRepository: any, pvLogRepository: any, visitedNodes: any[]) => {

    const node = await userNodeRepository.findByOrgId(nodeId);
    const nodePV = await pvLogRepository.findTotalPV(node.userId.toString(), fromDate, toDate)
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

            await traverseAndCalculateRevenue(child.orgId, month, year, fromDate, toDate, userNodeRepository, pvLogRepository, visitedNodes);

            child = await userNodeRepository.findByOrgId(child.orgId)
            const childPV = await pvLogRepository.findTotalPV(child.userId.toString(), fromDate, toDate)

            let selectedPV = (child ? (!child.leftmostChildId) ? childPV : child.groupedPV : 0);
            groupedPVForChild += selectedPV;
            groupedDeductionChild += (child ? (!child.leftmostChildId) ? await getPVAmount(childPV) : child.groupedDeductionForParent : 0)
            child = child.rightSiblingId ? await userNodeRepository.findByOrgId(child.rightSiblingId) : null
        }
    }

    // Visit this node;
    console.log(nodeId);
    // todo calculate revenue
    let groupedPV = node.leftmostChildId ? (nodePV + groupedPVForChild) : nodePV;
    let groupedSlabPercentage = await getPVSlabPercentage(groupedPV);
    let groupedSum = await getPVAmount(groupedPV);
    let groupedDeductionForParent = groupedSum + groupedDeductionChild;
    let individualIncome = node.leftmostChildId ? (nodePV * 30 * (groupedSlabPercentage / 100)) : 0;

    let revenue = ((groupedSum - groupedDeductionChild) + individualIncome);

    await userNodeRepository.findByOrgIdAndUpdate(
        nodeId,
        {
            groupedPV: groupedPV,
            groupedDeductionForParent: groupedDeductionForParent,
            individualIncome: individualIncome,
            revenue: revenue
        })

    await userNodeRepository.updateRevenueLog(
        {
            userId: node.userId,
            orgId: nodeId,
            month,
            year,
            fromDate: fromDate,
            toDate: toDate,
            groupedPV,
            groupedDeductionForParent,
            individualIncome,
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

export default getMonthRevenue;
