"use server";

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function getReviews(productId: string) {
  const reviews = await prisma.review.findMany({
    where: { productId },
    include: {
      user: {
        select: { name: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return reviews.map(r => ({
    ...r,
    userName: r.user.name
  }));
}

export async function submitReview(productId: string, userId: string, rating: number, comment: string) {
  try {
    // Check if user already reviewed
    const existing = await prisma.review.findFirst({
      where: { productId, userId }
    });

    if (existing) {
      return { success: false, error: "You have already reviewed this product." };
    }

    // Check if they bought it for "verifiedPurchase"
    const orderWithProduct = await prisma.orderItem.findFirst({
      where: {
        order: { userId },
        productId
      }
    });

    await prisma.review.create({
      data: {
        productId,
        userId,
        rating,
        comment,
        verifiedPurchase: !!orderWithProduct
      }
    });

    // Recalculate average rating
    const allReviews = await prisma.review.aggregate({
      where: { productId },
      _avg: { rating: true }
    });

    if (allReviews._avg.rating) {
      await prisma.product.update({
        where: { id: productId },
        data: { rating: parseFloat(allReviews._avg.rating.toFixed(1)) }
      });
    }

    revalidatePath(`/product/${productId}`);
    return { success: true };
  } catch (error: any) {
    console.error("Failed to submit review:", error);
    return { success: false, error: error.message };
  }
}
