'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Check, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

interface Variant {
  id: string;
  size: string;
  color: string;
  price: number;
  sku: string;
}

interface ProductCardProps {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  categoryName: string;
  image: string;
  variants: Variant[];
}

export default function ProductCard({
  id,
  title,
  slug,
  description,
  categoryName,
  image,
  variants,
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedSize, setAddedSize] = useState<string | null>(null);

  const defaultVariant = variants[0];
  const price = defaultVariant ? Number(defaultVariant.price) : 0;
  const uniqueColors = Array.from(new Set(variants.map((v) => v.color))).slice(0, 3);

  const handleQuickAdd = (e: React.MouseEvent, variant: Variant) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      productId: id,
      variantId: variant.id,
      slug,
      name: title,
      price: Number(variant.price),
      size: Number(variant.size) || 42,
      color: variant.color || 'Standard',
      image,
      quantity: 1,
    });

    setAddedSize(variant.size);
    setTimeout(() => setAddedSize(null), 1600);
  };

  return (
    <div className="group relative bg-white rounded-3xl border border-stone-200/80 hover:border-amber-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image Stage */}
      <Link href={`/product/${slug}`} className="relative aspect-[4/3] bg-stone-100 overflow-hidden block">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Top Left Category Pill */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-stone-900 shadow-xs border border-stone-200/50">
          {categoryName}
        </span>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setWishlisted(!wishlisted);
          }}
          aria-label="Save to wishlist"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center shadow-xs hover:scale-110 transition-transform border border-stone-200/50"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted ? 'fill-rose-500 text-rose-500' : 'text-stone-700'
            }`}
          />
        </button>

        {/* Quick-Add Size Overlay on Desktop Hover */}
        {variants.length > 0 && (
          <div className="hidden sm:flex flex-col gap-1.5 absolute inset-x-3 bottom-3 p-2.5 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 border border-stone-200/60">
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-stone-500 text-center">
              Quick Add EU Size
            </span>
            <div className="flex items-center justify-center gap-1 flex-wrap">
              {variants.slice(0, 5).map((v) => {
                const isAdded = addedSize === v.size;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={(e) => handleQuickAdd(e, v)}
                    className={`min-w-[34px] h-7 px-2 rounded-lg text-[10px] font-bold transition ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-stone-100 hover:bg-stone-900 hover:text-white text-stone-900'
                    }`}
                  >
                    {isAdded ? <Check className="w-3 h-3 mx-auto" /> : v.size}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </Link>

      {/* Details */}
      <Link href={`/product/${slug}`} className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-stone-900 group-hover:text-amber-700 transition line-clamp-1">
              {title}
            </h3>
          </div>
          {description && (
            <p className="text-[11px] text-stone-500 mt-1 line-clamp-2 leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Color Swatches */}
        {uniqueColors.length > 0 && (
          <div className="flex items-center gap-1.5">
            {uniqueColors.map((color) => (
              <span
                key={color}
                className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 border border-stone-200/50"
              >
                {color}
              </span>
            ))}
          </div>
        )}

        {/* Price + Action */}
        <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
          <span className="text-base font-black font-mono text-stone-900">
            {price > 0 ? `Rs. ${price.toLocaleString()}` : 'View Sizes'}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-900 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
            {addedSize ? (
              <span className="text-emerald-600">Added EU {addedSize}</span>
            ) : (
              <>
                Shop <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </span>
        </div>
      </Link>
    </div>
  );
}
