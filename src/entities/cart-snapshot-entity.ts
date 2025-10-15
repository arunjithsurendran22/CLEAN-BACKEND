
class CartSnapShotEntity {
    public _id: string | null;
    public documentStatus: boolean;
    public userId: string;
    public subTotal: number;
    public aramsolDiscountAbsolute: number;
    public aramsoleDiscountPercentage: number;
    public promocodeApplied: string;
    public promocodeDiscountAbsolute: number;
    public promocodeDiscountPercentage: number;
    public taxIncludedAbsolute: number;
    public taxIncludedPercentage: number;
    public grandTotal: number;
    public createdUser: string | null;
    public createdAt: Date | null;
    public updatedUser: string | null;
    public updatedAt: Date | null;

    constructor(
        _id: string | null,
        documentStatus: boolean,
        userId: string,
        subTotal: number,
        aramsolDiscountAbsolute: number,
        aramsoleDiscountPercentage: number,
        promocodeApplied: string,
        promocodeDiscountAbsolute: number,
        promocodeDiscountPercentage: number,
        taxIncludedAbsolute: number,
        taxIncludedPercentage: number,
        grandTotal: number,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null,
    ) {
        this._id = _id
        this.documentStatus = documentStatus
        this.userId = userId;
        this.subTotal = subTotal;
        this.aramsolDiscountAbsolute = aramsolDiscountAbsolute;
        this.aramsoleDiscountPercentage = aramsoleDiscountPercentage;
        this.promocodeApplied = promocodeApplied;
        this.promocodeDiscountAbsolute = promocodeDiscountAbsolute
        this.promocodeDiscountPercentage = promocodeDiscountPercentage
        this.taxIncludedAbsolute = taxIncludedAbsolute
        this.taxIncludedPercentage = taxIncludedPercentage
        this.grandTotal = grandTotal;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}

export default CartSnapShotEntity;
