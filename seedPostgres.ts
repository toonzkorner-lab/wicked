import { PrismaClient } from '@prisma/client';
import fs from 'fs';

const prisma = new PrismaClient();

async function main() {
  const data = JSON.parse(fs.readFileSync('products_backup.json', 'utf-8'));
  
  let count = 0;
  for (const product of data) {
    await prisma.product.create({
      data: {
        id: product.id,
        name: product.name,
        price: product.price,
        category: product.category,
        subcategory: product.subcategory,
        image: product.image,
        video: product.video,
        description: product.description,
        rating: product.rating,
        inventory: product.inventory,
      }
    });
    count++;
  }
  
  console.log(`Successfully seeded ${count} products to PostgreSQL!`);
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
