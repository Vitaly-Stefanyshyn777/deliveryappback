"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedShops = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const shops = [
    { name: 'Central Flowers', address: 'Khreshchatyk 1, Kyiv', rating: 4.9, latitude: 50.4501, longitude: 30.5234 },
    { name: 'East Bloom', address: 'Kharkivske Hwy 20, Kyiv', rating: 4.4, latitude: 50.4049, longitude: 30.6056 },
    { name: 'River Garden', address: 'Naberezhno-Lugova 8, Kyiv', rating: 3.8, latitude: 50.472, longitude: 30.516 },
];
async function seedShops() {
    for (const shop of shops) {
        await prisma.shop.upsert({
            where: { name: shop.name },
            update: shop,
            create: shop,
        });
    }
}
exports.seedShops = seedShops;
//# sourceMappingURL=shops.seed.js.map