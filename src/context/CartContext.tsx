"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '@/lib/data';
import { useAuth } from './AuthContext';
import { saveAbandonedCart } from '@/actions/cart';

interface CartItem {
  product: Product;
  quantity: number;
  isSubscription?: boolean;
  selectedVariant?: { id: string; name: string; price: number } | null;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, isSubscription?: boolean, selectedVariant?: any) => void;
  removeFromCart: (productId: string, isSubscription?: boolean, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, isSubscription?: boolean, variantId?: string) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { user } = useAuth();

  // Save to DB when cart changes and user is logged in
  useEffect(() => {
    if (!user) return;
    
    const timeoutId = setTimeout(() => {
      if (cart.length > 0) {
        saveAbandonedCart(user.id, JSON.stringify(cart));
      }
    }, 2000); // 2 second debounce

    return () => clearTimeout(timeoutId);
  }, [cart, user]);

  const addToCart = (product: Product, quantity: number = 1, isSubscription: boolean = false, selectedVariant: any = null) => {
    setCart(prev => {
      const existing = prev.find(item => 
        item.product.id === product.id && 
        !!item.isSubscription === isSubscription && 
        item.selectedVariant?.id === selectedVariant?.id
      );
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id && !!item.isSubscription === isSubscription && item.selectedVariant?.id === selectedVariant?.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, isSubscription, selectedVariant }];
    });
  };

  const removeFromCart = (productId: string, isSubscription: boolean = false, variantId: string = '') => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && !!item.isSubscription === isSubscription && (item.selectedVariant?.id || '') === variantId)));
  };

  const updateQuantity = (productId: string, quantity: number, isSubscription: boolean = false, variantId: string = '') => {
    if (quantity <= 0) {
      removeFromCart(productId, isSubscription, variantId);
      return;
    }
    setCart(prev => prev.map(item => 
      (item.product.id === productId && !!item.isSubscription === isSubscription && (item.selectedVariant?.id || '') === variantId) ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => {
    const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    return total + (itemPrice * (item.isSubscription ? 0.9 : 1) * item.quantity);
  }, 0);
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
