'use server';

import { prisma } from '@/lib/db';

export async function searchProductsQuick(query: string) {
  return await prisma.product.findMany({
    where: { 
      OR: [ 
        { name: { contains: query, mode: 'insensitive' } }, 
        { description: { contains: query, mode: 'insensitive' } } 
      ] 
    },
    take: 5
  });
}
