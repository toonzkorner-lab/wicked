"use server";

import { prisma } from "@/lib/db";

export async function getRecommendations(query: string) {
  const lowerQuery = query.toLowerCase();
  
  // Clean up and extract useful keywords from the chat message
  const ignoreWords = ['i', 'need', 'want', 'looking', 'for', 'some', 'the', 'a', 'an', 'is', 'are', 'help', 'me', 'find'];
  const terms = lowerQuery
    .split(/[\s,\.]+/)
    .filter(t => t.length > 2 && !ignoreWords.includes(t));

  if (terms.length > 0) {
    // Try to find products matching the keywords
    const conditions = terms.map(term => ({
      OR: [
        { name: { contains: term, mode: 'insensitive' as const } },
        { description: { contains: term, mode: 'insensitive' as const } },
        { category: { contains: term, mode: 'insensitive' as const } },
        { tags: { contains: term, mode: 'insensitive' as const } },
        { subcategory: { contains: term, mode: 'insensitive' as const } }
      ]
    }));

    const products = await prisma.product.findMany({
      where: {
        OR: conditions
      },
      take: 4,
    });

    if (products.length > 0) {
      return products;
    }
  }

  // Fallbacks if keyword search yields nothing
  if (lowerQuery.includes("sleep") || lowerQuery.includes("relax")) {
    return await prisma.product.findMany({
      where: {
        OR: [
          { category: "flower", subcategory: "indica" },
          { subcategory: "gummies" },
        ],
      },
      take: 4,
    });
  } else if (lowerQuery.includes("energy") || lowerQuery.includes("focus")) {
    return await prisma.product.findMany({
      where: {
        subcategory: "sativa",
      },
      take: 4,
    });
  } else {
    // True fallback: random recent products
    return await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
      take: 4,
    });
  }
}
