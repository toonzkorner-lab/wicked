import { prisma } from '@/lib/db';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'glass' | 'vapes' | 'flower' | 'edibles' | 'accessories' | 'nicotine' | string;
  subcategory: string;
  image: string;
  video?: string | null;
  description: string;
  rating: number;
  inventory: number;
  tags?: string | null;
  badge?: string | null;
  gallery?: string[];
}

export async function getProducts() {
  return await prisma.product.findMany();
}

export async function getFeaturedProducts() {
  return await prisma.product.findMany({
    take: 5,
    orderBy: { rating: 'desc' }
  });
}

export async function getUniqueCategories() {
  const items = await prisma.product.findMany({
    select: { category: true, subcategory: true },
    distinct: ['category', 'subcategory']
  });
  
  const categories: Record<string, Set<string>> = {};
  items.forEach(item => {
    if (!categories[item.category]) categories[item.category] = new Set();
    if (item.subcategory) categories[item.category].add(item.subcategory);
  });
  
  return Object.entries(categories).map(([cat, subs]) => ({
    name: cat,
    subcategories: Array.from(subs)
  }));
}

export async function getProductById(id: string) {
  return await prisma.product.findUnique({ where: { id } });
}

export async function getRelatedProducts(productId: string, category: string, limit = 4) {
  return await prisma.product.findMany({
    where: {
      category,
      id: { not: productId }
    },
    take: limit
  });
}

export async function getFrequentlyBoughtTogether(productId: string, category: string) {
  // Simple algorithm: fetch 2 products from a DIFFERENT category to simulate cross-selling
  let fbt = await prisma.product.findMany({
    where: {
      category: { not: category },
      id: { not: productId }
    },
    take: 2,
    orderBy: { rating: 'desc' }
  });

  // If there are no products in other categories, just grab any other products
  if (fbt.length < 2) {
    fbt = await prisma.product.findMany({
      where: {
        id: { not: productId }
      },
      take: 2,
      orderBy: { rating: 'desc' }
    });
  }

  return fbt;
}
