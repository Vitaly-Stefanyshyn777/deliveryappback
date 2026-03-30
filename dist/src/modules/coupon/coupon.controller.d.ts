import { CouponService } from './coupon.service';
export declare class CouponController {
    private readonly coupons;
    constructor(coupons: CouponService);
    listActive(): Promise<{
        id: string;
        code: string;
        description: string;
        discountPercent: number;
        discountAmount: number;
        startsAt: Date;
        endsAt: Date;
        imageUrl: string;
        appliesToProductId: string;
        appliesToCategory: string;
    }[]>;
    validate(code: string, total?: string): Promise<{
        discountPercent: number;
        discountAmount: number;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        description: string;
        startsAt: Date;
        endsAt: Date;
        isActive: boolean;
        maxRedemptions: number;
        usedRedemptions: number;
        minOrderTotal: number;
        imageUrl: string;
        appliesToProductId: string;
        appliesToCategory: string;
    }>;
}
