"use server";

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

const POINTS_TO_DOLLAR_RATIO = 0.05; // 1 point = $0.05

export async function redeemPoints(userId: string, pointsToRedeem: number) {
  try {
    if (pointsToRedeem <= 0) return { success: false, error: 'Must redeem at least 1 point' };

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return { success: false, error: 'User not found' };

    if (user.points < pointsToRedeem) {
      return { success: false, error: 'Insufficient points' };
    }

    const discountValue = pointsToRedeem * POINTS_TO_DOLLAR_RATIO;
    const code = `REWARD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    await prisma.$transaction(async (tx) => {
      // Deduct points
      await tx.user.update({
        where: { id: userId },
        data: {
          points: {
            decrement: pointsToRedeem
          }
        }
      });

      // Create single-use coupon
      await tx.coupon.create({
        data: {
          code,
          discountType: 'fixed',
          discountValue,
          isActive: true,
          usageLimit: 1,
          onePerUser: false, // It's just a general code they can use once
        }
      });
    });

    revalidatePath('/profile');
    return { success: true, code, discountValue };
  } catch (error: any) {
    console.error("Failed to redeem points:", error);
    return { success: false, error: 'Failed to redeem points' };
  }
}
