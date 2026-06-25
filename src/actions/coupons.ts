"use server";

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function createCoupon(formData: FormData) {
  try {
    const code = formData.get('code') as string;
    const discountType = formData.get('discountType') as string;
    const discountValue = parseFloat(formData.get('discountValue') as string);
    const isActive = formData.get('isActive') === 'on';
    
    const expiresAtStr = formData.get('expiresAt') as string;
    const expiresAt = expiresAtStr ? new Date(expiresAtStr) : null;
    const minSpendStr = formData.get('minSpend') as string;
    const minSpend = minSpendStr ? parseFloat(minSpendStr) : null;
    const usageLimitStr = formData.get('usageLimit') as string;
    const usageLimit = usageLimitStr ? parseInt(usageLimitStr, 10) : null;
    const onePerUser = formData.get('onePerUser') === 'on';

    const existing = await prisma.coupon.findUnique({ where: { code: code.toUpperCase() } });
    if (existing) {
      return { success: false, error: 'Coupon code already exists' };
    }

    const newCoupon = await prisma.coupon.create({
      data: {
        code: code.toUpperCase(),
        discountType,
        discountValue,
        isActive,
        expiresAt,
        minSpend,
        usageLimit,
        onePerUser
      }
    });

    revalidatePath('/admin/coupons');
    return { success: true, coupon: newCoupon };
  } catch (error) {
    console.error("Failed to create coupon:", error);
    return { success: false, error: 'Failed to create coupon' };
  }
}

export async function deleteCoupon(couponId: string) {
  try {
    await prisma.coupon.delete({ where: { id: couponId } });
    revalidatePath('/admin/coupons');
    return { success: true };
  } catch (error) {
    console.error("Failed to delete coupon:", error);
    return { success: false, error: 'Failed to delete coupon' };
  }
}

export async function getCoupons() {
  return await prisma.coupon.findMany({
    orderBy: { createdAt: 'desc' }
  });
}

export async function validateCoupon(code: string, subtotal: number = 0, email?: string, userId?: string) {
  try {
    const coupon = await prisma.coupon.findUnique({ where: { code: code.toUpperCase() } });
    
    if (!coupon) {
      return { success: false, error: 'Invalid promo code' };
    }
    
    if (!coupon.isActive) {
      return { success: false, error: 'Promo code is inactive' };
    }

    if (coupon.expiresAt && new Date() > coupon.expiresAt) {
      return { success: false, error: 'Promo code has expired' };
    }

    if (coupon.minSpend && subtotal < coupon.minSpend) {
      return { success: false, error: `This promo requires a minimum spend of $${coupon.minSpend.toFixed(2)}` };
    }

    if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
      return { success: false, error: 'Promo code usage limit reached' };
    }

    if (coupon.onePerUser) {
      if (!email && !userId) {
        // Just warning. If they proceed to checkout without email, we'll catch it there.
      } else {
        const pastOrder = await prisma.order.findFirst({
          where: {
            couponCode: coupon.code,
            OR: [
              ...(email ? [{ shippingDetails: { contains: email } }] : []),
              ...(userId ? [{ userId }] : [])
            ]
          }
        });

        if (pastOrder) {
          return { success: false, error: 'You have already used this promo code once.' };
        }
      }
    }

    return { success: true, coupon };
  } catch (error) {
    console.error("Failed to validate coupon:", error);
    return { success: false, error: 'Validation failed' };
  }
}
