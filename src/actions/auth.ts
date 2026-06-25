"use server";

import { prisma } from '@/lib/db';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role?: 'customer' | 'admin' | 'manager' | 'owner';
  points: number;
  createdAt: string;
}

import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'wicked_smokes_super_secret_key_123');

export async function setAuthSession(userId: string) {
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(JWT_SECRET);
    
  const cookieStore = await cookies();
  cookieStore.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7 // 7 days
  });
}

export async function getAuthSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get('session')?.value;
  if (!token) return null;
  
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: payload.userId as string } });
    if (!user) return null;
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      points: user.points,
      createdAt: user.createdAt.toISOString()
    };
  } catch (err) {
    return null;
  }
}

export async function logoutUserAction() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
}

export async function loginUser(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const user = await prisma.user.findUnique({ where: { email } });

  if (user && user.password === password) {
    await setAuthSession(user.id);
    return {
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        points: user.points,
        createdAt: user.createdAt.toISOString()
      }
    };
  }
  return { success: false, error: 'Invalid email or password' };
}

export async function registerUser(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    return { success: false, error: 'User already exists' };
  }

  const newUser = await prisma.user.create({
    data: {
      name,
      email,
      password,
      role: 'customer'
    }
  });

  await setAuthSession(newUser.id);
  
  return {
    success: true,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      points: newUser.points,
      createdAt: newUser.createdAt.toISOString()
    }
  };
}

export async function getAllUsers() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' }
  });
  return users.map(u => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    points: u.points,
    createdAt: u.createdAt.toISOString()
  }));
}

export async function updateUserRole(userId: string, newRole: 'customer' | 'admin' | 'manager' | 'owner') {
  try {
    await prisma.user.update({
      where: { id: userId },
      data: { role: newRole }
    });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
