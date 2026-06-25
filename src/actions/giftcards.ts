'use server';

import { prisma } from '@/lib/db';

export async function purchaseGiftCard(amount: number, email: string, ownerId?: string) {
  // Generate a random code like GIFT-XXXXX
  const randomChars = Math.random().toString(36).substring(2, 7).toUpperCase();
  const code = `GIFT-${randomChars}`;

  await prisma.giftCard.create({
    data: {
      code,
      balance: amount,
      isActive: true,
      ownerId: ownerId || null,
    },
  });

  const { sendGiftCardEmail } = await import('@/lib/email');
  await sendGiftCardEmail(email, code, amount).catch(e => console.error("Gift card email error:", e));

  return code;
}

export async function getUserGiftCards(userId: string) {
  return await prisma.giftCard.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: 'desc' }
  });
}

export async function validateGiftCard(code: string) {
  const giftCard = await prisma.giftCard.findUnique({
    where: { code },
  });

  if (!giftCard) {
    return { error: 'Invalid gift card code' };
  }

  if (!giftCard.isActive || giftCard.balance <= 0) {
    return { error: 'Gift card is inactive or has zero balance' };
  }

  return { giftCard };
}

export async function claimGiftCard(code: string, userId: string) {
  const giftCard = await prisma.giftCard.findUnique({
    where: { code },
  });

  if (!giftCard) {
    return { success: false, error: 'Invalid gift card code' };
  }

  if (!giftCard.isActive || giftCard.balance <= 0) {
    return { success: false, error: 'Gift card is inactive or has zero balance' };
  }

  if (giftCard.ownerId) {
    if (giftCard.ownerId === userId) {
      return { success: false, error: 'You have already claimed this gift card' };
    }
    return { success: false, error: 'Gift card is already claimed by another user' };
  }

  await prisma.giftCard.update({
    where: { code },
    data: { ownerId: userId },
  });

  return { success: true };
}
