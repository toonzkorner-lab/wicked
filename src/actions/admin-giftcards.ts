'use server';

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function generateAdminGiftCard(balance: number) {
  const code = 'GIFT-' + Math.random().toString(36).substring(2, 8).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
  await prisma.giftCard.create({
    data: {
      balance,
      code
    }
  });
  revalidatePath('/admin/gift-cards');
  return code;
}

export async function getAdminGiftCards() {
  return await prisma.giftCard.findMany({
    orderBy: { createdAt: 'desc' }
  });
}
