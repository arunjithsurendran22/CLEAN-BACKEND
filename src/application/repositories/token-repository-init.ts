const tokenRepositoryInit: any = (repository: any): any => {

    const createToken = (token: string, userId: string, expires: Date, type: string, blacklisted: boolean) => {
        return repository.saveToken(token, userId, expires, type, blacklisted);
    }

    const findTokenAndRemove = (token: string, type :string) => {
        return repository.removeToken(token, type);
    }

    const findToken = (token: string, type :string) => {
        return repository.getToken(token, type);
    }

    return {
        createToken,
        findTokenAndRemove,
        findToken
    }
}

export default tokenRepositoryInit;