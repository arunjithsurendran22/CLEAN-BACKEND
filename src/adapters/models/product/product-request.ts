export class ProductRequest {
    productName!: string;
    mrp!: number;
    sellingPrice!: number;
    discountPercentage!: number;
    description!: string;
    unit!: string;
    unitQuantity!: string;
    availableStockQuantity!: number;
    rating!: number;
    ratingCount!: number;
    reviewCount!: number;
    freeDeliveryAvailable!: number;
    productStatus!: 'active' | 'inactive'; // Enum values
    categories!: string[]; // Array of category IDs
    subcategories!: string[]; // Array of subcategory IDs
    images!: string[]
    createdUser?: string; // Optional, can be null
    createdAt?: Date; // Optional, default can be set in the model
    updatedUser?: string; // Optional, can be null
    updatedAt?: Date; // Optional, default can be set in the model
    adminId!: string; // If you need to track the admin creating/updating
    sku!:string;
    stockAvailable!: boolean;
}
