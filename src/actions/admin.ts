"use server";

import fs from 'fs';
import path from 'path';
import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

const uploadDir = path.join(process.cwd(), 'public', 'uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

async function handleFileUpload(file: File | null): Promise<string | undefined> {
  if (!file || file.size === 0) return undefined;
  
  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^a-zA-Z0-9.\-]/g, '_');
  const uniqueName = `${Date.now()}_${safeName}`;
  const filePath = path.join(uploadDir, uniqueName);
  
  fs.writeFileSync(filePath, buffer);
  return `/uploads/${uniqueName}`;
}

export async function addProduct(formData: FormData) {
  const category = formData.get('category') as string;
  const imageFile = formData.get('imageFile') as File | null;
  const videoFile = formData.get('videoFile') as File | null;
  
  const uploadedImagePath = await handleFileUpload(imageFile);
  const uploadedVideoPath = await handleFileUpload(videoFile);
  
  const galleryInput = formData.get('galleryURLs') as string;
  const gallery = galleryInput 
    ? galleryInput.split(',').map(s => s.trim()).filter(s => s.length > 0) 
    : [];

  const newProduct = await prisma.product.create({
    data: {
      name: formData.get('name') as string,
      price: parseFloat(formData.get('price') as string),
      category: category,
      subcategory: formData.get('subcategory') as string,
      image: uploadedImagePath || 'https://placehold.co/400x400/111111/ffffff?text=New+Product',
      video: uploadedVideoPath || null,
      description: formData.get('description') as string,
      rating: 5.0,
      inventory: parseInt((formData.get('inventory') as string) || '10', 10),
      badge: (formData.get('badge') as string) || null,
      tags: (formData.get('tags') as string) || null,
      gallery: gallery,
      variants: (formData.get('variants') as string) || null,
      isSubscriptionEligible: formData.get('isSubscriptionEligible') === 'on',
    }
  });
  
  revalidatePath('/', 'layout');
  return { success: true, product: newProduct };
}

export async function editProduct(id: string, formData: FormData) {
  const existingProduct = await prisma.product.findUnique({ where: { id } });
  
  if (!existingProduct) return { success: false, error: 'Product not found' };
  
  const imageFile = formData.get('imageFile') as File | null;
  const videoFile = formData.get('videoFile') as File | null;
  
  const uploadedImagePath = await handleFileUpload(imageFile);
  const uploadedVideoPath = await handleFileUpload(videoFile);
  
  const dataToUpdate: any = {
    name: formData.get('name') as string,
    price: parseFloat(formData.get('price') as string),
    category: formData.get('category') as string,
    subcategory: formData.get('subcategory') as string,
    description: formData.get('description') as string,
    inventory: parseInt((formData.get('inventory') as string) || '0', 10),
    badge: (formData.get('badge') as string) || null,
    tags: (formData.get('tags') as string) || null,
    variants: (formData.get('variants') as string) || null,
    isSubscriptionEligible: formData.get('isSubscriptionEligible') === 'on',
  };
  
  const galleryInput = formData.get('galleryURLs') as string;
  if (galleryInput !== null) {
    dataToUpdate.gallery = galleryInput 
      ? galleryInput.split(',').map(s => s.trim()).filter(s => s.length > 0) 
      : [];
  }
  
  if (uploadedImagePath) dataToUpdate.image = uploadedImagePath;
  if (uploadedVideoPath) dataToUpdate.video = uploadedVideoPath;
  
  const updatedProduct = await prisma.product.update({
    where: { id },
    data: dataToUpdate
  });
  
  revalidatePath('/', 'layout');
  return { success: true, product: updatedProduct };
}

export async function deleteProduct(productId: string) {
  await prisma.product.delete({ where: { id: productId } });
  revalidatePath('/', 'layout');
  return { success: true };
}

import { sendOrderStatusUpdate } from '@/lib/email';

export async function updateOrderStatus(orderId: string, status: string) {
  try {
    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: { status }
    });
    
    // Attempt to send email
    const shippingDetails = updatedOrder.shippingDetails ? JSON.parse(updatedOrder.shippingDetails) : null;
    let customerEmail = shippingDetails?.email;
    
    if (!customerEmail && updatedOrder.userId) {
      const u = await prisma.user.findUnique({ where: { id: updatedOrder.userId } });
      if (u) customerEmail = u.email;
    }

    if (customerEmail && shippingDetails?.name) {
      sendOrderStatusUpdate(customerEmail, updatedOrder.id, status, shippingDetails.name).catch(e => console.error("Email update error:", e));
    }

    revalidatePath('/admin/orders');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
