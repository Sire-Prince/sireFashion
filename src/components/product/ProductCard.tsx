'use client';

// next
import Image from 'next/image';

// react
import { useMemo, useRef, useState } from 'react';

// framer motion
import { LazyMotion, domAnimation, m } from 'framer-motion';

// clsx
import clsx from 'clsx';

// utils
import { getNumberWithOrdinal } from '@/lib/utils';

// settings
import { colors } from '@/settings/colors';

// types
// define local Product type based on your frontend-only data
export type Product = {
  handle: string;
  title: string;
  priceRange?: { minVariantPrice?: { amount: number } };
  images?: { url: string }[];
  options?: { name: string; values: string[] }[];
  variants?: {
    selectedOptions: { name: string; value: string }[];
    image?: { originalSrc: string };
  }[];
};

const FALLBACK_IMAGE = '/fallback.png'; // make sure this exists in /public

const ProductCard = ({
  product,
  rank,
  delay = 0,
  duration = 0.5
}: {
  product: Product;
  rank?: number;
  delay?: number;
  duration?: number;
}) => {
  const [activeImage, setActiveImage] = useState<'main' | 'hover' | string>('main');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Safe color variants extraction
  const colorVariants = useMemo(() => {
    if (!product?.options || !product?.variants) return [];

    const colorOption = product.options.find((option) => option.name === 'Color');
    if (!colorOption) return [];

    return colorOption.values
      .map((color) => {
        const variant = product.variants?.find(
          (v) => v.selectedOptions?.some((opt) => opt.name === 'Color' && opt.value === color)
        );
        return {
          name: color,
          image: variant?.image?.originalSrc || product.images?.[0]?.url || null
        };
      })
      .filter((v) => v.image);
  }, [product]);

  const mainImage = product?.images?.[0]?.url || FALLBACK_IMAGE;
  const hoverImage = product?.images?.[1]?.url || mainImage;

  return (
    <LazyMotion features={domAnimation}>
      <m.article
        className="relative flex w-[180px] flex-col items-center justify-center gap-[10px] sm:w-[280px]"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ ease: 'easeOut', duration, delay }}
        viewport={{ once: true }}
      >
        <a
          href={'/product/' + product.handle}
          onMouseEnter={() => {
            setActiveImage('hover');
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
          }}
          onMouseLeave={() => setActiveImage('main')}
        >
          <div className="relative aspect-[7/10] h-[257px] overflow-hidden rounded-[16px] sm:h-[400px]">
            {/* Rank badge */}
            {rank !== undefined && (
              <div className="absolute left-0 top-0 z-10 flex aspect-square w-[20%] max-w-[56px] items-center justify-center rounded-br-[16px] bg-white/50 text-[clamp(16px,4px_+_2vw,24px)] font-bold text-veryDarkPurple/70 backdrop-blur-sm">
                {getNumberWithOrdinal(rank)}
              </div>
            )}

            {/* Main Image */}
            <Image
              src={mainImage}
              alt={product.title || 'product image'}
              fill
              sizes="(min-width: 768px) 280px, 180px"
              className={clsx(
                'object-cover transition-all duration-500',
                activeImage === 'main' ? 'opacity-100' : 'opacity-0'
              )}
            />

            {/* Hover Image */}
            <Image
              src={hoverImage}
              alt={product.title || 'product image'}
              fill
              sizes="(min-width: 768px) 280px, 180px"
              className={clsx(
                'object-cover transition-all duration-500',
                activeImage === 'hover' ? 'opacity-100' : 'opacity-0'
              )}
            />

            {/* Color Variant Images */}
            {colorVariants.map((variant, i) => (
              <Image
                key={i}
                src={variant.image as string}
                alt={variant.name}
                fill
                sizes="(min-width: 768px) 280px, 180px"
                className={clsx(
                  'object-cover transition-all duration-300',
                  activeImage === variant.image ? 'opacity-100' : 'opacity-0'
                )}
              />
            ))}
          </div>
        </a>

        {/* Color buttons */}
        <div className="flex flex-wrap items-center justify-center gap-[24px] lg:gap-[8px]">
          {colorVariants.map((variant, i) => (
            <button
              key={i}
              className="aspect-square w-[20px] cursor-pointer rounded-full border border-purple"
              style={{
                backgroundColor: colors[variant.name as keyof typeof colors] || '#ccc'
              }}
              onClick={() => setActiveImage(variant.image as string)}
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
              }}
              onMouseLeave={() => {
                timeoutRef.current = setTimeout(() => setActiveImage('main'), 2000);
              }}
              title={variant.name}
            />
          ))}
        </div>

        {/* Title */}
        <a href={'/product/' + product.handle}>
          <h3 className="text-center font-quicksand text-[clamp(20px,8px_+_2vw,22px)] font-bold text-darkPurple transition-all duration-300 hover:text-purple">
            {product.title}
          </h3>
        </a>

        {/* Price */}
        <p className="font-lora text-[clamp(20px,8px_+_2vw,24px)] text-darkPurple">
          {Intl.NumberFormat('ja-JP', {
            style: 'currency',
            currency: 'JPY'
          }).format(Number(product?.priceRange?.minVariantPrice?.amount || 0))}
        </p>
      </m.article>
    </LazyMotion>
  );
};

export default ProductCard;


