'use server'

import { prisma } from '@/lib/db';

export async function getProductsByIds(ids: string[]) {
  if (!ids || ids.length === 0) return [];
  
  const products = await prisma.product.findMany({
    where: {
      id: { in: ids }
    }
  });

  // Preserve the order of IDs from the local storage
  return ids.map(id => products.find(p => p.id === id)).filter(Boolean);
}
