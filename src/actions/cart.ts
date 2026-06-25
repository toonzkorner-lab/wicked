'use server';

import { prisma } from '@/lib/db';

export async function saveAbandonedCart(userId: string, cartData: string) {
  try {
    await prisma.abandonedCart.upsert({
      where: { userId },
      update: { cartData },
      create: { userId, cartData }
    });
    return { success: true };
  } catch (error) {
    console.error('Failed to save abandoned cart', error);
    return { success: false };
  }
}

export async function clearAbandonedCart(userId: string) {
  try {
    await prisma.abandonedCart.delete({
      where: { userId }
    });
    return { success: true };
  } catch (error) {
    // Ignore error if cart doesn't exist
    return { success: true };
  }
}

export async function getAbandonedCarts() {
  try {
    return await prisma.abandonedCart.findMany({
      include: {
        user: { select: { name: true, email: true } }
      },
      orderBy: { updatedAt: 'desc' }
    });
  } catch (error) {
    console.error('Failed to fetch abandoned carts', error);
    return [];
  }
}
