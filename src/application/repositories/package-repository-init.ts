const packageRepositoryInit: any = (repository: any): any => {

    const getAllPackages = () => {
        return repository.findAllPackages();
    }

    const getPackage = (packageId: string) => {
        return repository.findOnePackage(packageId)
    }

    return {
        getAllPackages,
        getPackage
    }
}

export default packageRepositoryInit;