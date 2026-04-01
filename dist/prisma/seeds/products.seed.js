"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedProducts = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const ASSET_BASE_URL = process.env.PUBLIC_URL || 'http://localhost:3300';
const REMOVE_PRODUCT_NAMES = [
    'Соус BBQ',
    'Соус Сирний',
    'Кільця цибулеві',
    'Нагетси курячі',
    'Фреш Апельсиновий',
    'Салат Нісуаз',
    'Піцца BBQ Курка',
    'Піцца Гавайська',
    'Кріспі Чікен',
    'Сирники',
    'Капучино',
    'Еспресо',
    'Піцца Міт Ловер',
    'Пепероні',
    'Грецький салат',
    'Піцца 4 Сири',
    'Бургер BBQ',
];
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
        imageUrl: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=800',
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
        imageUrl: 'https://images.unsplash.com/photo-1548365328-9f547f3d9b17?w=800',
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
        imageUrl: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800',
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
        imageUrl: 'https://picsum.photos/seed/product-burger-bbq/800/600',
    },
    {
        name: 'Піцца 4 Сири',
        price: 410,
        category: 'Піца',
        imageUrl: 'https://picsum.photos/seed/product-pizza-4cheese/800/600',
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
        imageUrl: `${ASSET_BASE_URL}/static/images/products/chicken-crispy.svg`,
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
        imageUrl: `${ASSET_BASE_URL}/static/images/products/pizza-meat-lovers.svg`,
    },
    {
        name: 'Еспресо',
        price: 55,
        category: 'Напої',
        imageUrl: `${ASSET_BASE_URL}/static/images/products/espresso.svg`,
    },
    {
        name: 'Капучино',
        price: 65,
        category: 'Напої',
        imageUrl: `${ASSET_BASE_URL}/static/images/products/cappuccino.svg`,
    },
    {
        name: 'Сирники',
        price: 145,
        category: 'Десерти',
        imageUrl: `${ASSET_BASE_URL}/static/images/products/syrnyky.svg`,
    },
    {
        name: 'Бургер Грибний',
        price: 335,
        category: 'Бургери',
        imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800',
    },
    {
        name: 'Бургер Подвійний',
        price: 410,
        category: 'Бургери',
        imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800',
    },
    {
        name: 'Піцца Гавайська',
        price: 405,
        category: 'Піца',
        imageUrl: 'https://picsum.photos/seed/product-pizza-hawaiian/800/600',
    },
    {
        name: 'Піцца Вегетаріанська',
        price: 375,
        category: 'Піца',
        imageUrl: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=800',
    },
    {
        name: 'Піцца BBQ Курка',
        price: 420,
        category: 'Піца',
        imageUrl: 'https://picsum.photos/seed/product-pizza-bbq-chicken/800/600',
    },
    {
        name: 'Салат Авокадо',
        price: 235,
        category: 'Салати',
        imageUrl: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=800',
    },
    {
        name: 'Салат Нісуаз',
        price: 255,
        category: 'Салати',
        imageUrl: `${ASSET_BASE_URL}/static/images/products/salad-nicoise.svg`,
    },
    {
        name: 'Фреш Апельсиновий',
        price: 95,
        category: 'Напої',
        imageUrl: `${ASSET_BASE_URL}/static/images/products/orange-juice.svg`,
    },
    {
        name: 'Чай Лимонний',
        price: 60,
        category: 'Напої',
        imageUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800',
    },
    {
        name: 'Молочний коктейль',
        price: 110,
        category: 'Напої',
        imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800',
    },
    {
        name: 'Мафін чорничний',
        price: 95,
        category: 'Десерти',
        imageUrl: 'https://images.unsplash.com/photo-1519869491916-8ca6f615d6bd?w=800',
    },
    {
        name: 'Тірамісу',
        price: 195,
        category: 'Десерти',
        imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800',
    },
    {
        name: 'Морозиво ванільне',
        price: 120,
        category: 'Десерти',
        imageUrl: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800',
    },
    {
        name: 'Нагетси курячі',
        price: 165,
        category: 'Снеки',
        imageUrl: `${ASSET_BASE_URL}/static/images/products/nuggets.svg`,
    },
    {
        name: 'Кільця цибулеві',
        price: 135,
        category: 'Снеки',
        imageUrl: `${ASSET_BASE_URL}/static/images/products/onion-rings.svg`,
    },
    {
        name: 'Соус Сирний',
        price: 35,
        category: 'Соуси',
        imageUrl: `${ASSET_BASE_URL}/static/images/products/sauce-cheese.svg`,
    },
    {
        name: 'Соус BBQ',
        price: 35,
        category: 'Соуси',
        imageUrl: `${ASSET_BASE_URL}/static/images/products/sauce-bbq.svg`,
    },
];
async function seedProducts() {
    console.log('🍔 Seeding products...');
    const res = await prisma.product.deleteMany({
        where: { name: { in: REMOVE_PRODUCT_NAMES } },
    });
    console.log(`🧹 Removed ${res.count} products (by name)`);
    const effectiveFoodData = foodData.filter((p) => !REMOVE_PRODUCT_NAMES.includes(p.name));
    for (const food of effectiveFoodData) {
        await prisma.product.upsert({
            where: { name: food.name },
            update: {
                price: food.price,
                category: food.category,
                imageUrl: food.imageUrl,
                description: `${food.name} для швидкої доставки`,
                isActive: true,
            },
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
    console.log(`✅ Seeded ${effectiveFoodData.length} products`);
}
exports.seedProducts = seedProducts;
exports.default = seedProducts;
//# sourceMappingURL=products.seed.js.map