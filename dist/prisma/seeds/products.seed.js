"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedProducts = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const foodData = [
    {
        name: 'Бургер Делюкс',
        price: 320,
        category: 'Бургери',
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
    },
    {
        name: 'Чізбургер Класичний',
        price: 280,
        category: 'Бургери',
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
    },
    {
        name: 'Маргарита',
        price: 360,
        category: 'Піца',
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    },
    {
        name: 'Пепероні',
        price: 390,
        category: 'Піца',
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    },
    {
        name: 'Салат Цезар',
        price: 210,
        category: 'Салати',
        imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800',
    },
    {
        name: 'Грецький салат',
        price: 190,
        category: 'Салати',
        imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800',
    },
    {
        name: 'Кола',
        price: 65,
        category: 'Напої',
        imageUrl: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800',
    },
    {
        name: 'Моршинська',
        price: 50,
        category: 'Напої',
        imageUrl: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800',
    },
    {
        name: 'Чізкейк',
        price: 170,
        category: 'Десерти',
        imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800',
    },
    {
        name: 'Шоколадний торт',
        price: 190,
        category: 'Десерти',
        imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
    },
    {
        name: 'Бургер BBQ',
        price: 340,
        category: 'Бургери',
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
    },
    {
        name: 'Піцца 4 Сири',
        price: 410,
        category: 'Піца',
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    },
    {
        name: 'Лимонад',
        price: 75,
        category: 'Напої',
        imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800',
    },
    {
        name: 'Картопля Фрі',
        price: 120,
        category: 'Снеки',
        imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800',
    },
    {
        name: 'Кріспі Чікен',
        price: 310,
        category: 'Бургери',
        imageUrl: 'https://images.unsplash.com/photo-1567620832903-c7f7a1e6c3b1?w=800',
    },
    {
        name: 'Салат з лососем',
        price: 250,
        category: 'Салати',
        imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800',
    },
    {
        name: 'Піцца Міт Ловер',
        price: 430,
        category: 'Піца',
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    },
    {
        name: 'Еспресо',
        price: 55,
        category: 'Напої',
        imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800',
    },
    {
        name: 'Капучино',
        price: 65,
        category: 'Напої',
        imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800',
    },
    {
        name: 'Сирники',
        price: 145,
        category: 'Десерти',
        imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800',
    },
];
async function seedProducts() {
    console.log('🍔 Seeding products...');
    for (const food of foodData) {
        await prisma.product.upsert({
            where: { name: food.name },
            update: {},
            create: {
                name: food.name,
                price: food.price,
                category: food.category,
                imageUrl: food.imageUrl,
                description: `${food.name} для швидкої доставки`,
                isActive: true,
            },
        });
    }
    console.log(`✅ Seeded ${foodData.length} products`);
}
exports.seedProducts = seedProducts;
exports.default = seedProducts;
//# sourceMappingURL=products.seed.js.map