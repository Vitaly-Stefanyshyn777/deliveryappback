import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './product.dto';
export declare class ProductService {
    private readonly prisma;
    private static readonly MAX_LIMIT;
    constructor(prisma: PrismaService);
    create(dto: CreateProductDto): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        description: string;
        price: number;
        priceOriginal: number;
        category: string;
        imageUrl: string;
        isActive: boolean;
        isHit: boolean;
        isNew: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}>;
    findAll(query: ProductQueryDto): Promise<{
        items: {
            discountPercent: number;
            id: string;
            name: string;
            description: string;
            price: number;
            priceOriginal: number;
            category: string;
            imageUrl: string;
            isActive: boolean;
            isHit: boolean;
            isNew: boolean;
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        sortBy: "name" | "price" | "createdAt" | "discountPercent";
        sortOrder: "asc" | "desc";
    }>;
    findOne(id: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        description: string;
        price: number;
        priceOriginal: number;
        category: string;
        imageUrl: string;
        isActive: boolean;
        isHit: boolean;
        isNew: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}>;
    update(id: string, dto: UpdateProductDto): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        description: string;
        price: number;
        priceOriginal: number;
        category: string;
        imageUrl: string;
        isActive: boolean;
        isHit: boolean;
        isNew: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}>;
    remove(id: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        description: string;
        price: number;
        priceOriginal: number;
        category: string;
        imageUrl: string;
        isActive: boolean;
        isHit: boolean;
        isNew: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}>;
    getCategories(): Promise<string[]>;
}
