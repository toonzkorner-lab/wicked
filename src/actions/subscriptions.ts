"use server";

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function getUserSubscriptions(userId: string) {
  return await prisma.subscription.findMany({
    where: { userId },
    include: { product: true },
    orderBy: { createdAt: 'desc' }
  });
}

export async function cancelSubscription(subscriptionId: string) {
  try {
    await prisma.subscription.update({
      where: { id: subscriptionId },
      data: { status: 'cancelled' }
    });
    revalidatePath('/profile');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to cancel subscription' };
  }
}
