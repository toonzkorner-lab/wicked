import { PrismaClient } from '@prisma/client';
import fs from 'fs';

const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany();
  fs.writeFileSync('products_backup.json', JSON.stringify(products, null, 2));
  console.log(`Exported ${products.length} products to products_backup.json`);
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
