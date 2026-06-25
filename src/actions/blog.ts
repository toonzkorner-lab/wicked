'use server';

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function getBlogPosts(publishedOnly = true) {
  return await prisma.blogPost.findMany({
    where: publishedOnly ? { published: true } : undefined,
    orderBy: { createdAt: 'desc' }
  });
}

export async function getBlogPostBySlug(slug: string) {
  return await prisma.blogPost.findUnique({
    where: { slug }
  });
}

export async function getBlogPostById(id: string) {
  return await prisma.blogPost.findUnique({
    where: { id }
  });
}

export async function createBlogPost(data: { title: string; slug: string; content: string; image?: string; published: boolean }) {
  try {
    await prisma.blogPost.create({
      data
    });
    revalidatePath('/blog');
    revalidatePath('/admin/blog');
    return { success: true };
  } catch (error: any) {
    console.error("Failed to create blog post:", error);
    return { success: false, error: error.message || 'Failed to create blog post' };
  }
}

export async function updateBlogPost(id: string, data: { title: string; slug: string; content: string; image?: string; published: boolean }) {
  try {
    await prisma.blogPost.update({
      where: { id },
      data
    });
    revalidatePath('/blog');
    revalidatePath('/admin/blog');
    revalidatePath(`/blog/${data.slug}`);
    return { success: true };
  } catch (error: any) {
    console.error("Failed to update blog post:", error);
    return { success: false, error: error.message || 'Failed to update blog post' };
  }
}

export async function deleteBlogPost(id: string) {
  try {
    await prisma.blogPost.delete({
      where: { id }
    });
    revalidatePath('/blog');
    revalidatePath('/admin/blog');
    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete blog post:", error);
    return { success: false, error: error.message || 'Failed to delete blog post' };
  }
}
