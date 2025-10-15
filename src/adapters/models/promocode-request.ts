export class PromocodeRequest {
    documentStatus!: boolean;
    title!: string | null;
    description!: string;
    promocode!: string;
    tag!: string;
    startDate!: Date | null;
    endDate!: Date | null;
    capacity!: number;
    claimedCount!: number;
    hasClaimLimit!: boolean;
    discountPercentage!: number;
    upToAmount!: number;
    bannerImageUrl!: string;
    homePageListing!: boolean;
    archived!: boolean;
    createdUser!: string | null;
    createdAt!: Date | null;
    updatedUser!: string | null;
    updatedAt!: Date | null;
}
