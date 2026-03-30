'use client';
import { useState } from 'react';

export type CartItem = {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
};

// Global cart variable to persist across components
let cart: CartItem[] = [];

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(cart);

  // Add item to cart
  const addToCart = (item: CartItem) => {
    const existing = cart.find((i) => i.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    setItems([...cart]);
  };

  // Remove item from cart
  const removeItem = (id: string) => {
    cart = cart.filter((item) => item.id !== id);
    setItems([...cart]);
  };

  // Update item quantity
  const updateItemQuantity = (id: string, qty: number) => {
    const item = cart.find((i) => i.id === id);
    if (item) item.quantity = qty;
    setItems([...cart]);
  };

  // Safe getter for cart lines (avoids undefined errors)
  const getCartLines = () => items ?? [];

  return {
    cart: items,
    addToCart,
    removeItem,
    updateItemQuantity,
    getCartLines
  };
}
