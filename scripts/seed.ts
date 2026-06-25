import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // 1. Seed Products
  const productsPath = path.join(process.cwd(), 'src', 'lib', 'data.json');
  if (fs.existsSync(productsPath)) {
    const productsData = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
    for (const product of productsData) {
      await prisma.product.upsert({
        where: { id: product.id },
        update: {},
        create: {
          id: product.id,
          name: product.name,
          price: product.price,
          category: product.category,
          subcategory: product.subcategory,
          image: product.image,
          video: product.video || null,
          description: product.description,
          rating: product.rating || 0,
          inventory: product.inventory !== undefined ? product.inventory : 10,
        },
      });
    }
    console.log(`Seeded ${productsData.length} products.`);
  }

  // 2. Seed Users
  const usersPath = path.join(process.cwd(), 'src', 'lib', 'users.json');
  if (fs.existsSync(usersPath)) {
    const usersData = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    for (const user of usersData) {
      await prisma.user.upsert({
        where: { email: user.email },
        update: {},
        create: {
          id: user.id,
          name: user.name,
          email: user.email,
          password: user.password,
          role: user.role || 'customer',
          createdAt: new Date(user.createdAt),
        },
      });
    }
    console.log(`Seeded ${usersData.length} users.`);
  }

  // 3. Seed Orders (if any exist)
  const ordersPath = path.join(process.cwd(), 'src', 'lib', 'orders.json');
  if (fs.existsSync(ordersPath)) {
    try {
      const ordersData = JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
      for (const order of ordersData) {
        // Find existing order
        const existing = await prisma.order.findUnique({ where: { id: order.id } });
        if (!existing) {
          await prisma.order.create({
            data: {
              id: order.id,
              userId: order.userId || null,
              total: order.total,
              status: order.status || 'pending',
              shippingDetails: typeof order.shippingDetails === 'string' ? order.shippingDetails : JSON.stringify(order.shippingDetails),
              createdAt: order.createdAt ? new Date(order.createdAt) : new Date(),
              items: {
                create: order.items.map((item: any) => ({
                  productId: item.product.id,
                  product: JSON.stringify(item.product),
                  quantity: item.quantity,
                  price: item.product.price
                }))
              }
            }
          });
        }
      }
      console.log(`Seeded ${ordersData.length} orders.`);
    } catch (e) {
      console.log('No valid orders.json to seed or error reading it.');
    }
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
