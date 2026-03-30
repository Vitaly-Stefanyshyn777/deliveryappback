import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const shops = [
  {
    name: 'Київ Делівері Хаб',
    address: 'вул. Хрещатик, 22, Київ, Україна',
    rating: 5.0,
    latitude: 50.4501,
    longitude: 30.5234,
  },
  {
    name: 'Лівий Берег Кухня',
    address: 'пр. Перемоги, 15, Київ, Україна',
    rating: 5.0,
    latitude: 50.4049,
    longitude: 30.6056,
  },
  {
    name: 'Львівський Фуд Пойнт',
    address: 'вул. Шевченка, 8, Львів, Україна',
    rating: 5.0,
    latitude: 49.8397,
    longitude: 24.0297,
  },
];

export async function seedShops() {
  for (const shop of shops) {
    await prisma.shop.upsert({
      where: { name: shop.name },
      update: shop,
      create: shop,
    });
  }
}
