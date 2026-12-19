'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import {
  ShoppingBag,
  ShieldCheck,
  RefreshCw,
  Truck,
  Check,
  ChevronRight,
  Layers,
  Award,
  Compass,
} from 'lucide-react';

const SIZE_MAP: Record<string, { pk: string; cm: string }> = {
  '39': { pk: '6', cm: '24.7 cm' },
  '40': { pk: '6.5', cm: '25.4 cm' },
  '41': { pk: '7.5', cm: '26.0 cm' },
  '42': { pk: '8', cm: '26.7 cm' },
  '43': { pk: '9', cm: '27.3 cm' },
  '44': { pk: '9.5', cm: '28.0 cm' },
  '45': { pk: '10.5', cm: '28.6 cm' },
};

export default function ProductClientView({ product }: { product: any }) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);

  const [selectedVariant, setSelectedVariant] = useState<any>(
    product.variants?.[0] || null
  );
  const [sizeUnit, setSizeUnit] = useState<'EU' | 'PK'>('EU');
  const [isAdding, setIsAdding] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const getProductImage = (slug: string) => {
    if (slug.includes('oxford')) return '/images/products/oxford.jpg';
    if (slug.includes('peshawari') || slug.includes('kaptaan'))
      return '/images/products/kaptaan.jpg';
    if (slug.includes('loafer')) return '/images/products/loafer.jpg';
    if (slug.includes('sneaker')) return '/images/products/sneaker.jpg';
    return '/images/products/oxford.jpg';
  };

  const heroImage = getProductImage(product.slug || '');
  const currentPrice = selectedVariant ? Number(selectedVariant.price) : 0;

  // Calculate available stock from StockBalance
  const totalStock = selectedVariant?.stockBalances
    ? selectedVariant.stockBalances.reduce(
        (sum: number, b: any) =>
          sum + Math.max(0, (b.onHand || 0) - (b.reservedOnline || 0)),
        0
      )
    : 12;

  const sizeInfo = selectedVariant ? SIZE_MAP[String(selectedVariant.size)] : null;

  const handleAddToCart = (buyNow = false) => {
    if (!selectedVariant) return;
    setIsAdding(true);

    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      slug: product.slug,
      name: product.title,
      price: currentPrice,
      size: Number(selectedVariant.size) || 42,
      color: selectedVariant.color || 'Standard',
      image: heroImage,
      quantity: 1,
    });

    setAddedSuccess(true);
    setIsAdding(false);

    if (buyNow) {
      router.push('/checkout');
    } else {
      setTimeout(() => setAddedSuccess(false), 2000);
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-500 mb-8">
          <Link href="/" className="hover:text-neutral-950 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            href={`/category/${product.Category?.slug || 'men'}`}
            className="hover:text-neutral-950 transition"
          >
            {product.Category?.name || 'Footwear'}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-neutral-950 line-clamp-1">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Product Image Stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-4">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-stone-200 border border-neutral-200/80 shadow-sm">
              <Image
                src={heroImage}
                alt={product.title}
                fill
                priority
                className="object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-extrabold uppercase tracking-widest text-neutral-900">
                Handcrafted in Karachi
              </span>
            </div>

            {/* Shoe Anatomy Highlights */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-white border border-neutral-200/70">
                <Award className="w-4 h-4 text-amber-700 mb-1.5" />
                <span className="block text-[10px] font-bold uppercase text-neutral-400">
                  Upper
                </span>
                <span className="text-xs font-extrabold text-neutral-900">
                  Full-Grain Leather
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-neutral-200/70">
                <Layers className="w-4 h-4 text-amber-700 mb-1.5" />
                <span className="block text-[10px] font-bold uppercase text-neutral-400">
                  Insole
                </span>
                <span className="text-xs font-extrabold text-neutral-900">
                  Memory Cushion
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-neutral-200/70">
                <Compass className="w-4 h-4 text-amber-700 mb-1.5" />
                <span className="block text-[10px] font-bold uppercase text-neutral-400">
                  Sole
                </span>
                <span className="text-xs font-extrabold text-neutral-900">
                  Hand-Stitched Welt
                </span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Purchase Panel */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-700">
                {product.Category?.name || 'Footwear'}
                {product.Brand?.name ? ` • ${product.Brand.name}` : ''}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight mt-1">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-3 mt-3">
                <span className="text-2xl font-black font-mono text-neutral-950">
                  Rs. {currentPrice.toLocaleString()}
                </span>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  {totalStock <= 4 && totalStock > 0
                    ? `Only ${totalStock} left`
                    : 'In Stock • Ready to Ship'}
                </span>
              </div>

              <p className="text-xs text-neutral-600 leading-relaxed mt-4">
                {product.description ||
                  'Crafted from supple full-grain cowhide with breathable leather lining and cushioned support engineered for all-day wear.'}
              </p>
            </div>

            {/* Interactive EU / PK Size Selector */}
            <div className="space-y-3 pt-2 border-t border-neutral-100">
              <div className="flex items-center justify-between">
                <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-900">
                  Select Size ({sizeUnit})
                </label>

                <div className="inline-flex p-0.5 rounded-full bg-neutral-100 border border-neutral-200">
                  {(['EU', 'PK'] as const).map((unit) => (
                    <button
                      key={unit}
                      type="button"
                      onClick={() => setSizeUnit(unit)}
                      className={`px-3 py-1 rounded-full text-[10px] font-extrabold transition ${
                        sizeUnit === unit
                          ? 'bg-neutral-950 text-white shadow-xs'
                          : 'text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      {unit}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {product.variants?.map((v: any) => {
                  const isSelected = selectedVariant?.id === v.id;
                  const mapped = SIZE_MAP[String(v.size)];
                  const label =
                    sizeUnit === 'PK' && mapped ? mapped.pk : v.size;

                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`h-11 rounded-xl text-xs font-bold border transition-all ${
                        isSelected
                          ? 'bg-neutral-950 text-white border-neutral-950 shadow-sm scale-[1.02]'
                          : 'bg-neutral-50 text-neutral-900 border-neutral-200 hover:border-neutral-950'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {selectedVariant && (
                <div className="flex items-center justify-between text-[11px] text-neutral-500 pt-1">
                  <span>
                    Color: <strong className="text-neutral-800">{selectedVariant.color}</strong>
                    {sizeInfo ? ` • Foot Length: ${sizeInfo.cm}` : ''}
                  </span>
                  <span className="font-mono">SKU: {selectedVariant.sku}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => handleAddToCart(false)}
                disabled={isAdding || !selectedVariant}
                className={`w-full py-4 rounded-full font-extrabold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-md active:scale-[0.99] ${
                  addedSuccess
                    ? 'bg-emerald-600 text-white'
                    : 'bg-neutral-950 hover:bg-neutral-800 text-white'
                }`}
              >
                {addedSuccess ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Shopping Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-amber-300" /> Add to Bag — Rs.{' '}
                    {currentPrice.toLocaleString()}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleAddToCart(true)}
                disabled={isAdding || !selectedVariant}
                className="w-full py-3.5 rounded-full bg-amber-300 hover:bg-amber-400 text-neutral-950 font-extrabold text-xs uppercase tracking-widest transition"
              >
                Buy Now with Cash on Delivery
              </button>
            </div>

            {/* Assurance List */}
            <div className="space-y-2.5 pt-4 border-t border-neutral-100 text-xs text-neutral-600">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-neutral-950 shrink-0" />
                <span>Free express shipping nationwide on orders over Rs. 4,999.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-neutral-950 shrink-0" />
                <span>Open-parcel COD verification before paying the rider.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <RefreshCw className="w-4 h-4 text-neutral-950 shrink-0" />
                <span>7-day instant size exchange online or at 4 Karachi stores.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
