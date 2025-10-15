import PurchasedPackageEntity from "../../entities/purchased-package-entity";

const packagePurchaseRepositoryInit: any = (repository: any): any => {

    const createPackagePurchase = (packagePurchaseEntity: PurchasedPackageEntity) => {
        return repository.addPurchase(packagePurchaseEntity);
    }

    const updatePurchaseData = (id :string, updateEntity :any) => {
        return repository.updatePurchase(id, updateEntity)
    }

    const getPurchasedPackage = (userId :string) => {
        return repository.findPurchasedPackage(userId);
    }

    const getPurchasedPackageByOrgId = (orgId :string) => {
        return repository.findPurchasedPackageByOrgId(orgId);
    }

    const findPurchaseDetailsByPaymentOrder = (orderId: string) => {
        return repository.findPurchasedPackageByOrderId(orderId);
    }

    return {
        createPackagePurchase,
        updatePurchaseData,
        getPurchasedPackage,
        getPurchasedPackageByOrgId,
        findPurchaseDetailsByPaymentOrder
    }
}

export default packagePurchaseRepositoryInit;