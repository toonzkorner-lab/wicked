import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding badges...');
  
  const products = await prisma.product.findMany();
  
  for (const product of products) {
    const random = Math.random();
    let badge = null;
    
    if (random > 0.85) {
      badge = 'Best Seller';
    } else if (random > 0.70) {
      badge = 'New';
    } else if (random > 0.60 && product.price > 100) {
      badge = 'Premium';
    }
    
    if (badge) {
      await prisma.product.update({
        where: { id: product.id },
        data: { badge }
      });
    }
  }

  console.log('Done seeding badges!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
