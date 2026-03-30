// src/types/product.ts
export type Product = {
  handle: string;
  title: string;
  priceRange: { minVariantPrice: { amount: number } };
  images?: { url: string }[];
  options?: { name: string; values: string[] }[];
  variants?: {
    selectedOptions: { name: string; value: string }[];
    image?: { originalSrc: string };
  }[];
};

export const products = [
  {
    id: '1',
    handle: 'organic-cotton-essential-tee',
    title: 'Organic Cotton Essential Tee',
    description: 'Soft, breathable organic cotton tee perfect for everyday wear.',
    priceRange: { minVariantPrice: { amount: '89', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: 'https://picsum.photos/id/1015/800/1000', altText: 'Organic Cotton Tee' } }
      ]
    },
    tags: ['organic', 'cotton', 'best-seller'],
    productType: 'Tops'
  },
  {
    id: '2',
    handle: 'recycled-denim-straight-jeans',
    title: 'Recycled Denim Straight Jeans',
    description: 'Sustainable denim made from recycled materials.',
    priceRange: { minVariantPrice: { amount: '145', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: 'https://picsum.photos/id/106/800/1000', altText: 'Recycled Denim Jeans' } }
      ]
    },
    tags: ['recycled', 'denim', 'sustainable'],
    productType: 'Bottoms'
  },
  {
    id: '3',
    handle: 'ankara-inspired-eco-shirt',
    title: 'Ankara Inspired Eco Shirt',
    description: 'Modern take on traditional patterns using sustainable fabric.',
    priceRange: { minVariantPrice: { amount: '115', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: 'https://picsum.photos/id/201/800/1000', altText: 'Ankara Eco Shirt' } }
      ]
    },
    tags: ['ankara', 'linen', 'ghana-made'],
    productType: 'Tops'
  },
  {
    id: '4',
    handle: 'sustainable-wide-leg-trousers',
    title: 'Sustainable Wide Leg Trousers',
    description: 'Elegant wide-leg trousers perfect for everyday elegance.',
    priceRange: { minVariantPrice: { amount: '125', currencyCode: 'USD' } },
    images: {
      edges: [
        { node: { url: 'https://picsum.photos/id/1060/800/1000', altText: 'Wide Leg Trousers' } }
      ]
    },
    tags: ['linen', 'sustainable', 'elegant'],
    productType: 'Bottoms'
  }
];

export const getProducts = () => products;
export const getProduct = (handle) => products?.find((p) => p.handle === handle);
