import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding tags...');
  
  const glassProducts = await prisma.product.findMany({ where: { category: 'glass' } });
  
  for (const product of glassProducts) {
    let tags: string[] = [];
    if (product.subcategory === 'water-pipes') {
      tags = Math.random() > 0.5 ? ['Glass', 'Percolator'] : ['Silicone', 'Beaker'];
    } else if (product.subcategory === 'hand-pipes') {
      tags = Math.random() > 0.5 ? ['Glass', 'Spoon'] : ['Wood', 'Sherlock'];
    } else if (product.subcategory === 'dab-rigs') {
      tags = ['Glass', 'Recycler'];
    }
    
    if (tags.length > 0) {
      await prisma.product.update({
        where: { id: product.id },
        data: { tags: tags.join(',') }
      });
    }
  }

  const vapes = await prisma.product.findMany({ where: { category: 'vapes' } });
  for (const vape of vapes) {
    const tags = Math.random() > 0.5 ? ['510 Thread', 'Variable Voltage'] : ['Disposable', 'Rechargeable'];
    await prisma.product.update({
      where: { id: vape.id },
      data: { tags: tags.join(',') }
    });
  }

  console.log('Done seeding tags!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
