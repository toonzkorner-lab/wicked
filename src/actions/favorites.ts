"use server";

import { prisma } from '@/lib/db';
import { getAuthSession } from './auth';
import { revalidatePath } from 'next/cache';

export async function toggleFavorite(productId: string) {
  try {
    const user = await getAuthSession();
    if (!user) {
      return { success: false, error: 'Must be logged in to favorite items.' };
    }

    // Check if already favorited
    const existing = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId: user.id,
          productId
        }
      }
    });

    if (existing) {
      // Remove it
      await prisma.favorite.delete({ where: { id: existing.id } });
    } else {
      // Add it
      await prisma.favorite.create({
        data: {
          userId: user.id,
          productId
        }
      });
    }

    revalidatePath('/', 'layout');
    return { success: true, isFavorited: !existing };
  } catch (error) {
    console.error("Toggle favorite error:", error);
    return { success: false, error: 'Failed to update favorite status.' };
  }
}

export async function checkFavoriteStatus(productId: string) {
  const user = await getAuthSession();
  if (!user) return false;

  const existing = await prisma.favorite.findUnique({
    where: {
      userId_productId: {
        userId: user.id,
        productId
      }
    }
  });

  return !!existing;
}

export async function getFavorites() {
  const user = await getAuthSession();
  if (!user) return [];

  const favorites = await prisma.favorite.findMany({
    where: { userId: user.id },
    include: { product: true },
    orderBy: { createdAt: 'desc' }
  });

  return favorites.map(f => f.product);
}
