class BannerEntity {
    _id: string | null;
    documentStatus: boolean;
    title: string;
    categoryId: string | null;
    subcategoryId: string | null;
    productId: string | null;
    bannerImageUrl: string;
    sortNumber: number;
    archived: boolean;
    description: string;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;

    constructor(
        _id: string | null,
        documentStatus: boolean,
        title: string,
        categoryId: string | null,
        subcategoryId: string | null,
        productId: string | null,
        bannerImageUrl: string,
        sortNumber: number,
        archived: boolean,
        description :string,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null,
    ) {
        this._id = _id;
        this.documentStatus = documentStatus;
        this.title = title;
        this.categoryId = categoryId;
        this.subcategoryId = subcategoryId;
        this.productId = productId;
        this.bannerImageUrl = bannerImageUrl;
        this.sortNumber = sortNumber;
        this.archived = archived;
        this.description = description;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}

export default BannerEntity;
