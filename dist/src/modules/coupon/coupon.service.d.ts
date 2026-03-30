import { PrismaService } from '../prisma/prisma.service';
export declare class CouponService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    validate(code: string, total?: number): Promise<{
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
