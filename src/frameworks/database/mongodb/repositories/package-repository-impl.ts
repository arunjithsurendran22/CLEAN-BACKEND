import PACKAGE from "../models/package/package";

const packageRepositoryImpl = () => {

    /**
    * Find all packages
    */
    const findAllPackages = async () => {
        const packages = await PACKAGE.find().sort({ sortNumber: 1 });
        return packages;
    };

    /**
     *Get one package 
     * @param {string} packageId 
     * @returns 
     */
    const findOnePackage = async (packageId: string) => {
        const packageData = await PACKAGE.findById(packageId);
        return packageData;
    }

    return {
        findAllPackages,
        findOnePackage
    }
}

export default packageRepositoryImpl;