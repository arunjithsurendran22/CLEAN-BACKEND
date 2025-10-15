const settingsRepositoryInit: any = (repository :any): any => {
    const findOneAndUpdate = () => { return repository.findOneAndUpdate(); }
    return {
        findOneAndUpdate
    }
}

export default settingsRepositoryInit;