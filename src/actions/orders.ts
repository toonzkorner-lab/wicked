"use server";

import { prisma } from '@/lib/db';
import { Product } from '@/lib/data';
import { revalidatePath } from 'next/cache';
import { clearAbandonedCart } from './cart';
import { sendOrderReceipt } from '@/lib/email';

export interface OrderItem {
  product: Product & { isSubscription?: boolean; selectedVariant?: { id: string; name: string; price: number } | null };
  quantity: number;
  price?: number;
}

export async function createOrder(
  items: OrderItem[], 
  total: number, 
  shippingDetails: { name: string, address: string, city: string, state: string, zip: string, email?: string }, 
  userId?: string,
  couponCode?: string,
  pointsUsed: number = 0,
  giftCardCode?: string,
  giftCardAmount?: number
) {
  try {
    const pointsEarned = Math.floor(total);

    const newOrder = await prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          userId: userId || null,
          total,
          status: 'pending',
          shippingDetails: JSON.stringify(shippingDetails),
          couponCode: couponCode || null,
          giftCardCode: giftCardCode || null,
          giftCardAmount: giftCardAmount || 0,
          pointsEarned,
          pointsUsed,
          items: {
            create: items.map(item => ({
              productId: item.product.id,
              product: JSON.stringify(item.product),
              quantity: item.quantity,
              price: item.product.price
            }))
          }
        }
      });

      // Deduct Inventory and Create Subscriptions
      for (const item of items) {
        if (item.product.inventory !== undefined && item.product.inventory > 0) {
          await tx.product.updateMany({
            where: { id: item.product.id },
            data: {
              inventory: {
                decrement: item.quantity
              }
            }
          });
        }

        if (item.product.isSubscription && userId) {
          const nextMonth = new Date();
          nextMonth.setMonth(nextMonth.getMonth() + 1);
          await tx.subscription.create({
            data: {
              userId,
              productId: item.product.id,
              variantName: item.product.selectedVariant?.name || null,
              quantity: item.quantity,
              price: item.price || item.product.price * 0.9,
              frequency: 'monthly',
              status: 'active',
              nextDelivery: nextMonth
            }
          });
        }
      }

      if (couponCode) {
        try {
          await tx.coupon.update({
            where: { code: couponCode },
            data: {
              usageCount: {
                increment: 1
              }
            }
          });
        } catch (e) {
          console.error("Failed to increment coupon usage:", e);
        }
      }

      if (giftCardCode && giftCardAmount) {
        await tx.giftCard.update({
          where: { code: giftCardCode },
          data: {
            balance: {
              decrement: giftCardAmount
            }
          }
        });
      }

      // Update User Points and clear abandoned cart
      if (userId) {
        await tx.user.update({
          where: { id: userId },
          data: {
            points: {
              increment: pointsEarned - pointsUsed
            }
          }
        });

        await tx.abandonedCart.deleteMany({
          where: { userId }
        });
      }

      return order;
    });

    revalidatePath('/', 'layout');

    // Send email receipt
    let customerEmail = shippingDetails.email;
    if (!customerEmail && userId) {
      const u = await prisma.user.findUnique({ where: { id: userId } });
      if (u) customerEmail = u.email;
    }

    if (customerEmail) {
      const { sendOrderReceipt, sendSubscriptionConfirmation } = await import('@/lib/email');
      
      // Send asynchronously without blocking response
      sendOrderReceipt(customerEmail, newOrder.id, total, shippingDetails.name, items).catch(e => console.error("Email error:", e));

      // Send subscription confirmations
      for (const item of items) {
        if (item.product.isSubscription) {
          sendSubscriptionConfirmation(
            customerEmail, 
            shippingDetails.name, 
            item.product.name, 
            item.product.selectedVariant?.name
          ).catch(e => console.error("Sub Email error:", e));
        }
      }
    }

    return { success: true, orderId: newOrder.id };
  } catch (error: any) {
    console.error("Order creation failed:", error);
    return { success: false, error: error?.message || 'Failed to process order' };
  }
}

export async function getOrders() {
  const orders = await prisma.order.findMany({
    include: {
      items: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  return orders.map(order => ({
    id: order.id,
    userId: order.userId,
    total: order.total,
    status: order.status,
    couponCode: order.couponCode,
    shippingDetails: JSON.parse(order.shippingDetails),
    date: order.createdAt.toISOString(),
    items: order.items.map(item => ({
      product: JSON.parse(item.product),
      quantity: item.quantity
    }))
  }));
}

export async function updateOrderStatus(orderId: string, status: string) {
  await prisma.order.update({
    where: { id: orderId },
    data: { status }
  });
  return { success: true };
}

export async function getUserOrders(userId: string) {
  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: 'desc' }
  });

  return orders.map(order => ({
    id: order.id,
    userId: order.userId,
    total: order.total,
    status: order.status,
    couponCode: order.couponCode,
    shippingDetails: JSON.parse(order.shippingDetails),
    date: order.createdAt.toISOString(),
    items: order.items.map(item => ({
      product: JSON.parse(item.product),
      quantity: item.quantity
    }))
  }));
}

export async function deleteOrder(orderId: string) {
  try {
    await prisma.order.delete({
      where: { id: orderId }
    });
    revalidatePath('/', 'layout');
    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete order:", error);
    return { success: false, error: error?.message || 'Failed to delete order' };
  }
}

export async function trackOrder(orderId: string, email: string) {
  try {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: true,
        user: true
      }
    });

    if (!order) {
      return { success: false, error: 'Order not found.' };
    }

    const shippingDetails = JSON.parse(order.shippingDetails);
    
    // Check if email matches shipping details or associated user account
    if (
      shippingDetails.email?.toLowerCase() !== email.toLowerCase() && 
      order.user?.email.toLowerCase() !== email.toLowerCase()
    ) {
      // Return order not found for security instead of unauthorized
      return { success: false, error: 'Order not found.' };
    }

    return {
      success: true,
      order: {
        id: order.id,
        status: order.status,
        date: order.createdAt.toISOString(),
        total: order.total,
        shippingDetails: shippingDetails,
        items: order.items.map(item => ({
          product: JSON.parse(item.product),
          quantity: item.quantity,
          price: item.price
        }))
      }
    };
  } catch (error: any) {
    console.error("Failed to track order:", error);
    return { success: false, error: 'An error occurred while tracking the order.' };
  }
}
