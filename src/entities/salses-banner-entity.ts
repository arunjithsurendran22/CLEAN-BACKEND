
class SalseBannerEntity {
    _id: string | null;
    documentStatus: boolean;
    tag: string;
    title: string;
    startDate: Date | null;
    endDate: Date | null;
    showCountDown: boolean;
    startingPrice: number;
    maxDiscountPercentage :number;
    categoryId: string | null;
    subcategoryId: string | null;
    productId: string | null;
    backgroundImageUrl: string;
    sortNumber: number;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;

    constructor(
        _id: string | null,
        documentStatus: boolean,
        tag :string,
        title: string,
        startDate: Date | null,
        endDate: Date | null,
        showCountDown: boolean,
        startingPrice: number,
        maxDiscountPercentage: number,
        categoryId: string | null,
        subcategoryId: string | null,
        productId: string | null,
        backgroundImageUrl: string,
        sortNumber: number,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null,
    ) {
        this._id = _id;
        this.documentStatus = documentStatus;
        this.tag = tag;
        this.title = title;
        this.startDate = startDate;
        this.endDate = endDate;
        this.showCountDown = showCountDown;
        this.startingPrice = startingPrice;
        this.maxDiscountPercentage = maxDiscountPercentage
        this.categoryId = categoryId;
        this.subcategoryId = subcategoryId;
        this.productId = productId;
        this.backgroundImageUrl = backgroundImageUrl;
        this.sortNumber = sortNumber;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}

export default SalseBannerEntity;
