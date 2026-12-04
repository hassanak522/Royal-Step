import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import {
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Truck,
  MapPin,
  Sparkles,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

const CATEGORY_TILES = [
  {
    title: 'Executive Formals',
    subtitle: 'Full-grain Oxfords & Monks',
    href: '/category/men?sub=oxfords',
    badge: 'Bestseller',
  },
  {
    title: 'Heritage Peshawari',
    subtitle: 'Hand-stitched Kaptaan classics',
    href: '/category/traditional',
    badge: 'Artisan Crafted',
  },
  {
    title: 'Smart Loafers',
    subtitle: 'Boardroom to weekend comfort',
    href: '/category/men?sub=loafers',
    badge: 'New Season',
  },
  {
    title: 'Urban Sneakers',
    subtitle: 'Lightweight cushioned soles',
    href: '/category/men?sub=sneakers',
    badge: 'Trending',
  },
  {
    title: 'Women’s Edit',
    subtitle: 'Heels, flats & festive khussas',
    href: '/category/women',
    badge: 'Collection',
  },
  {
    title: 'Leather Accessories',
    subtitle: 'Belts, wallets & care kits',
    href: '/category/accessories',
    badge: 'Essentials',
  },
];

const KARACHI_STORES = [
  {
    name: 'Clifton Flagship',
    area: 'Block 5, Near Park Towers, Clifton',
    timings: '12:00 PM – 11:30 PM',
  },
  {
    name: 'Tariq Road Outlet',
    area: 'Main Tariq Road, PECHS Block 2',
    timings: '12:00 PM – 11:30 PM',
  },
  {
    name: 'Saddar Heritage Store',
    area: 'Zaibunnisa Street, Saddar',
    timings: '11:00 AM – 10:00 PM',
  },
  {
    name: 'Gulshan-e-Iqbal Store',
    area: 'Main Rashid Minhas Road, Block 6',
    timings: '12:00 PM – 11:30 PM',
  },
];

export default async function HomePage() {
  let featuredProducts: any[] = [];

  try {
    featuredProducts = await prisma.product.findMany({
      where: { active: true },
      include: {
        Category: true,
        variants: {
          where: { active: true },
          orderBy: { price: 'asc' },
          take: 1,
        },
      },
      take: 8,
      orderBy: { createdAt: 'desc' },
    });
  } catch (error) {
    console.error('Database fetch warning on HomePage:', error);
  }

  return (
    <div className="bg-white text-neutral-900 font-sans">
      {/* 1. HERO CAMPAIGN BANNER */}
      <section className="relative bg-neutral-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 z-10">
            <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 text-amber-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Autumn / Winter 2026 Collection
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.08]">
              Built for Every <span className="text-amber-400">Stride</span> You Take.
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
              From hand-burnished leather Oxfords to double-sole Kaptaan chappals—discover footwear engineered for unmatched comfort and durability across Pakistan.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/category/men"
                className="px-7 py-3.5 bg-white text-neutral-950 hover:bg-amber-400 font-black text-xs uppercase tracking-wider rounded-lg transition flex items-center gap-2"
              >
                Explore Men’s Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/category/traditional"
                className="px-7 py-3.5 bg-transparent border border-neutral-700 hover:border-white text-white font-bold text-xs uppercase tracking-wider rounded-lg transition"
              >
                Shop Traditional Chappals
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
              Signature Craftsmanship
            </span>
            <h3 className="text-xl font-black uppercase">
              100% Full-Grain Cowhide & Hand-Stitched Welts
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Every pair undergoes a 24-point quality inspection at our Karachi workshop before dispatch. Enjoy open-parcel verification before paying Cash on Delivery.
            </p>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-neutral-800 text-center">
              <div>
                <span className="block text-lg font-black text-white">4</span>
                <span className="text-[10px] text-neutral-400 uppercase">Karachi Stores</span>
              </div>
              <div>
                <span className="block text-lg font-black text-white">7-Day</span>
                <span className="text-[10px] text-neutral-400 uppercase">Easy Exchange</span>
              </div>
              <div>
                <span className="block text-lg font-black text-white">COD</span>
                <span className="text-[10px] text-neutral-400 uppercase">Open Parcel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
              Curated Categories
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mt-1">
              Shop by Style
            </h2>
          </div>
          <Link
            href="/category/men"
            className="text-xs font-extrabold uppercase tracking-wider text-neutral-900 hover:underline flex items-center gap-1"
          >
            View All Styles <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORY_TILES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group p-6 rounded-2xl border border-neutral-200 bg-neutral-50/70 hover:bg-neutral-950 hover:text-white hover:border-neutral-950 transition flex flex-col justify-between min-h-[150px]"
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-white text-neutral-900 group-hover:bg-amber-400 group-hover:text-neutral-950 border border-neutral-200 group-hover:border-transparent">
                  {cat.badge}
                </span>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-white group-hover:translate-x-1 transition" />
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-black uppercase tracking-tight">{cat.title}</h3>
                <p className="text-xs text-neutral-500 group-hover:text-neutral-300 mt-0.5">
                  {cat.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. TRENDING & NEW ARRIVALS PRODUCT GRID */}
      <section className="bg-neutral-50 py-14 border-t border-b border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-700">
                Customer Favorites
              </span>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mt-1">
                Trending Footwear
              </h2>
            </div>
            <Link
              href="/category/new-arrivals"
              className="text-xs font-extrabold uppercase tracking-wider text-neutral-900 hover:underline flex items-center gap-1"
            >
              Shop New Arrivals <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-neutral-200 text-xs text-neutral-500">
              Products added in your ERP catalog will appear here automatically.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {featuredProducts.map((product) => {
                const defaultVariant = product.variants?.[0];
                const activePrice = defaultVariant ? Number(defaultVariant.price) : 0;

                return (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-md transition flex flex-col"
                  >
                    <div className="relative aspect-square bg-neutral-100 overflow-hidden">
                      <Image
                        src="/placeholder.png"
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-neutral-400">
                          {product.Category?.name || 'Footwear'}
                        </span>
                        <h3 className="text-xs sm:text-sm font-bold text-neutral-900 group-hover:underline line-clamp-1 mt-0.5">
                          {product.title}
                        </h3>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-sm font-black font-mono text-neutral-950">
                          {activePrice > 0 ? `Rs. ${activePrice.toLocaleString()}` : 'View Sizes'}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. VALUE & TRUST STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl border border-neutral-200 flex items-start gap-4">
            <Truck className="w-6 h-6 text-neutral-900 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase">Nationwide Express Shipping</h4>
              <p className="text-xs text-neutral-500 mt-1">
                Fast tracked delivery via Leopards Courier across Karachi, Lahore, Islamabad, and 200+ cities.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-neutral-200 flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-neutral-900 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase">Open-Parcel COD Verification</h4>
              <p className="text-xs text-neutral-500 mt-1">
                Inspect your footwear quality and sizing upon arrival before handing cash to the rider.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-neutral-200 flex items-start gap-4">
            <RefreshCw className="w-6 h-6 text-neutral-900 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase">7-Day Hassle-Free Size Exchange</h4>
              <p className="text-xs text-neutral-500 mt-1">
                Wrong size? Swap easily online or walk into any of our 4 Karachi retail outlets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. KARACHI RETAIL OUTLETS DIRECTORY */}
      <section id="stores" className="bg-neutral-950 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="mb-8">
            <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
              Experience In Person
            </span>
            <h2 className="text-2xl font-black uppercase tracking-tight mt-1">
              Our Karachi Retail Stores
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {KARACHI_STORES.map((store) => (
              <div
                key={store.name}
                className="p-5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2"
              >
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase">
                  <MapPin className="w-4 h-4" /> {store.name}
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">{store.area}</p>
                <p className="text-[11px] font-mono text-neutral-500 pt-1">{store.timings}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}