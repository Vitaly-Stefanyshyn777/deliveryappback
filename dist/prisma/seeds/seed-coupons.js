"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedCoupons = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedCoupons() {
    const coupons = [
        {
            code: 'WELCOME10',
            description: '-10% на перше замовлення',
            discountPercent: 10,
            imageUrl: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800',
            isActive: true,
        },
        {
            code: 'FREESHIP',
            description: 'Безкоштовна доставка (еквівалент 100 грн)',
            discountAmount: 100,
            imageUrl: 'https://images.unsplash.com/photo-1520637836862-4d197d17c88a?w=800',
            isActive: true,
        },
        {
            code: 'ROSES15',
            description: '-15% на категорію Піца',
            discountPercent: 15,
            appliesToCategory: 'Піца',
            imageUrl: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800',
            isActive: true,
        },
    ];
    for (const c of coupons) {
        await prisma.coupon.upsert({
            where: { code: c.code },
            update: Object.assign({}, c),
            create: Object.assign({}, c),
        });
    }
}
exports.seedCoupons = seedCoupons;
async function main() {
    await seedCoupons();
    console.log('✅ Seeded demo coupons (TS)');
}
if (require.main === module) {
    main()
        .catch((e) => {
        console.error(e);
        process.exit(1);
    })
        .finally(async () => {
        await prisma.$disconnect();
    });
}
//# sourceMappingURL=seed-coupons.js.map