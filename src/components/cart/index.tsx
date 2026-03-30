'use client';

// react
import { useEffect, useState } from 'react';

// components
import CartModal from './modal';

// ✅ Define a local CartItem type instead of importing from backend
type CartItem = {
  id: string;
  title: string;
  handle: string;
  quantity: number;
  price: number;
  image: string;
};

// mock cart data
const MOCK_CART: CartItem[] = [
  {
    id: '1',
    title: 'Sample Product 1',
    handle: 'sample-product-1',
    quantity: 1,
    price: 1999,
    image: '/fallback.png'
  },
  {
    id: '2',
    title: 'Sample Product 2',
    handle: 'sample-product-2',
    quantity: 2,
    price: 2999,
    image: '/fallback.png'
  }
];

export default function Cart() {
  const [cart, setCart] = useState<CartItem[] | null>(null);

  useEffect(() => {
    // simulate fetching cart from local storage or cookies
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    } else {
      setCart(MOCK_CART); // fallback mock
    }
  }, []);

  return <CartModal cart={cart} />;
}


