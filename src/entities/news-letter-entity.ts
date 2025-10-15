class NewsLetterEntity {
    public _id: string | null;
    public documentStatus: boolean;
    public email: string;
    public createdAt: Date | null;

    constructor(
        _id: string | null,
        documentStatus: boolean,
        email: string,
        createdAt: Date | null
    ) {
        this._id = _id;
        this.documentStatus = documentStatus;
        this.email = email;
        this.createdAt = createdAt;
    }
}

export default NewsLetterEntity;
