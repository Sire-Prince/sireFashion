// src/lib/shopify-mock.ts

export const getCart = async (id: string) => [];
export const addItem = async (...args: any) => null;
export const removeItem = async (...args: any) => null;

export const getMenu = async (name: string) => [
  { id: '1', title: 'Men', path: '/category/men', items: [] },
  { id: '2', title: 'Women', path: '/category/women', items: [] }
];

export const getProducts = async (collection: string) => [];

export async function getPage(page: string) {
  // Mock response to simulate Shopify page
  return {
    title: 'sireFashion Page',
    seo: {
      title: 'sireFashion SEO Title'
    }
  };
}

export async function getMenu(menuName: string) {
  // Mock menu
  return [
    { title: 'Home', href: '/' },
    { title: 'Shop', href: '/shop' },
    { title: 'About', href: '/about' }
  ];
}
export type CartItem = {
  id: string;
  title: string;
  handle: string;
  quantity: number;
  price: number;
  image: string;
};

export type Product = {
  handle: string;
  title: string;
  price: number;
  images: { url: string }[];
  collection: string;
  options?: any[];
  variants?: any[];
};

// Optional: Menu type for safety
export type Menu = {
  id: string;
  title: string;
  path: string; // must match Link
  items: Menu[]; // sub-items
};
