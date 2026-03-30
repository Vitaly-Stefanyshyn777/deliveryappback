import { ProductService } from './product.service';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './product.dto';
export declare class ProductController {
    private readonly products;
    constructor(products: ProductService);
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
    getCategories(): Promise<string[]>;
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
}
