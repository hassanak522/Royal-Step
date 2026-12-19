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
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

const COLLECTIONS = [
  {
    title: 'Executive Formals',
    subtitle: 'Hand-burnished full-grain Oxford & Derby shoes',
    tag: 'Master Craft',
    image: '/images/products/oxford.jpg',
    href: '/category/men?sub=oxfords',
    badge: 'Premium Full-Grain',
  },
  {
    title: 'Heritage Kaptaan',
    subtitle: 'Authentic hand-stitched Peshawari chappals',
    tag: 'Artisan Heritage',
    image: '/images/products/kaptaan.jpg',
    href: '/category/traditional',
    badge: 'Double-Tire Sole',
  },
  {
    title: 'Smart Loafers',
    subtitle: 'Luxury unlined suede & penny loafers',
    tag: 'All-Day Comfort',
    image: '/images/products/loafer.jpg',
    href: '/category/men?sub=loafers',
    badge: 'Cushioned Insole',
  },
  {
    title: 'Urban Sneakers',
    subtitle: 'Minimalist calfskin leather court trainers',
    tag: 'New Drop',
    image: '/images/products/sneaker.jpg',
    href: '/category/men?sub=sneakers',
    badge: 'Micro-Perforated',
  },
];

const QUICK_CATEGORIES = [
  { label: 'Executive Formals', href: '/category/men?sub=oxfords', count: 'Classic Oxfords' },
  { label: 'Kaptaan & Peshawari', href: '/category/traditional', count: 'Heritage Chappals' },
  { label: 'Smart Loafers', href: '/category/men?sub=loafers', count: 'Penny & Tassel' },
  { label: 'Urban Sneakers', href: '/category/men?sub=sneakers', count: 'Calfskin Trainers' },
  { label: 'Women’s Edit', href: '/category/women', count: 'Heels & Khussas' },
  { label: 'Value Deals', href: '/category/sale', count: 'Special Offers' },
];

const KARACHI_STORES = [
  {
    name: 'Clifton Flagship Lounge',
    area: 'Block 5, Near Park Towers, Clifton, Karachi',
    timings: '12:00 PM – 11:30 PM',
    tag: 'Flagship Showroom',
  },
  {
    name: 'Tariq Road Store',
    area: 'Main Tariq Road, PECHS Block 2, Karachi',
    timings: '12:00 PM – 11:30 PM',
    tag: 'High Street Outlet',
  },
  {
    name: 'Saddar Heritage Store',
    area: 'Zaibunnisa Street, Saddar, Karachi',
    timings: '11:00 AM – 10:00 PM',
    tag: 'Est. Heritage Lounge',
  },
  {
    name: 'Gulshan-e-Iqbal Store',
    area: 'Main Rashid Minhas Road, Block 6, Karachi',
    timings: '12:00 PM – 11:30 PM',
    tag: 'Family Showroom',
  },
];

export default async function HomePage() {
  let featuredProducts: any[] = [];

  try {
    featuredProducts = await prisma.product.findMany({
      where: { active: true },
      include: {
        Category: true,
        Brand: true,
        variants: {
          where: { active: true },
          orderBy: { price: 'asc' },
        },
      },
      take: 8,
      orderBy: { createdAt: 'desc' },
    });
  } catch (error) {
    console.error('Database fetch warning on HomePage:', error);
  }

  // Bind slug to generated shoe images
  const getProductImage = (slug: string) => {
    if (slug.includes('oxford')) return '/images/products/oxford.jpg';
    if (slug.includes('peshawari') || slug.includes('kaptaan')) return '/images/products/kaptaan.jpg';
    if (slug.includes('loafer')) return '/images/products/loafer.jpg';
    if (slug.includes('sneaker')) return '/images/products/sneaker.jpg';
    return '/images/products/oxford.jpg';
  };

  return (
    <div className="overflow-x-clip bg-[#FAFAFA]">
      {/* 1. HERO BANNER - SHOE CENTERSTAGE */}
      <section className="relative bg-[#0B0B0D] text-white border-b border-neutral-800/80 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-600/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-7 z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-[11px] font-bold tracking-widest uppercase text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Karachi Handcrafted • Authentic Full-Grain Leather
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight leading-[1.03] text-white">
              Step Into <br className="hidden sm:inline" />
              <span className="font-serif italic font-semibold text-amber-300">Royal</span> Prestige.
            </h1>

            <p className="text-sm sm:text-base text-neutral-300/90 max-w-xl leading-relaxed">
              Discover Pakistan's finest full-grain leather dress shoes and heritage Kaptaan chappals. Hand-burnished by master cobblers in Karachi, engineered with memory-cushioned support, and delivered with open-parcel inspection.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/category/men"
                className="group px-8 py-4 bg-white text-neutral-950 hover:bg-amber-300 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2.5 shadow-lg shadow-white/5"
              >
                Shop Footwear Collection
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/category/traditional"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/15 rounded-full text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 backdrop-blur-sm"
              >
                Traditional Chappals
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-neutral-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Open-Parcel Verification
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                7-Day Easy Size Exchange
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Free Delivery Rs. 4,999+
              </span>
            </div>
          </div>

          {/* Right Hero Product Feature */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end z-10">
            <div className="relative group w-full max-w-lg rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 p-5 shadow-2xl flex flex-col">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-950">
                <Image
                  src="/images/products/oxford.jpg"
                  alt="Royal Step Executive Oxford Leather"
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-neutral-950/80 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-amber-300 border border-amber-400/20">
                  Flagship Formal
                </span>
                <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-neutral-950/90 backdrop-blur-md text-xs font-mono font-bold text-white">
                  Rs. 7,500
                </span>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold uppercase text-white tracking-wide">
                    Executive Oxford Leather — Cognac
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Full-Grain Cowhide • Goodyear Welted • Memory Foam Cushion
                  </p>
                </div>
                <Link
                  href="/product/oxford-formal-leather"
                  className="w-10 h-10 rounded-full bg-amber-400 hover:bg-amber-300 text-neutral-950 flex items-center justify-center transition-all shadow-md"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HORIZONTAL CATEGORY SCROLL */}
      <section className="bg-white border-b border-neutral-200/70 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 overflow-x-auto scrollbar-none">
          <div className="flex items-center justify-between gap-3 min-w-max">
            {QUICK_CATEGORIES.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center gap-3 px-5 py-2.5 rounded-full bg-neutral-50 hover:bg-neutral-950 border border-neutral-200/80 hover:border-neutral-950 transition-all duration-200"
              >
                <span className="text-xs font-bold text-neutral-900 group-hover:text-white">
                  {item.label}
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-neutral-500 group-hover:bg-amber-300 group-hover:text-neutral-950">
                  {item.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHOE CATEGORIES & PHOTOGRAPHY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-700">
              The Footwear Collections
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 mt-1">
              Engineered by Style & Occasion
            </h2>
          </div>
          <Link
            href="/category/men"
            className="text-xs font-extrabold uppercase tracking-wider text-neutral-900 hover:text-amber-700 transition flex items-center gap-1.5"
          >
            Explore Complete Range <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.title}
              href={col.href}
              className="group bg-white rounded-3xl overflow-hidden border border-neutral-200/80 hover:border-neutral-950 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-black uppercase tracking-wider text-neutral-900 shadow-xs">
                  {col.tag}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-neutral-950 group-hover:text-amber-700 transition">
                    {col.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                    {col.subtitle}
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-50 text-amber-800 rounded-md">
                    {col.badge}
                  </span>
                  <span className="text-xs font-bold text-neutral-900 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    View <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. PRODUCT CATALOG - LIVE PRODUCTS WITH SHOE SPECIFICS */}
      <section className="bg-white py-16 border-y border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-neutral-400">
                Karachi Workshop Releases
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 mt-1">
                Trending Footwear
              </h2>
            </div>
            <Link
              href="/category/men"
              className="text-xs font-extrabold uppercase tracking-wider text-neutral-900 hover:text-amber-700 transition flex items-center gap-1.5"
            >
              View All Shoes <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="text-center py-16 bg-neutral-50 rounded-3xl border border-dashed border-neutral-300">
              <p className="text-sm font-bold text-neutral-800">
                Your footwear catalog is ready.
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Run 'npx tsx prisma/seed-store.ts' to display shoe catalog items here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => {
                const defaultVariant = product.variants?.[0];
                const activePrice = defaultVariant ? Number(defaultVariant.price) : 0;
                const availableSizes =
                  product.variants
                    ?.map((v: any) => v.size)
                    .filter((v: string, i: number, a: string[]) => a.indexOf(v) === i)
                    .slice(0, 5) || [];

                return (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group bg-[#FAFAFA] rounded-3xl border border-neutral-200/80 hover:border-neutral-950 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
                  >
                    {/* Shoe Picture Canvas */}
                    <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden">
                      <Image
                        src={getProductImage(product.slug)}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-black uppercase tracking-wider text-neutral-900 shadow-xs">
                        {product.Category?.name || 'Footwear'}
                      </span>
                    </div>

                    {/* Shoe Card Info */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="text-sm font-extrabold text-neutral-950 group-hover:text-amber-700 transition line-clamp-1">
                          {product.title}
                        </h3>
                        <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2 leading-relaxed">
                          {product.description ||
                            'Handcrafted premium footwear built for lasting comfort and durability.'}
                        </p>
                      </div>

                      {/* EU Size Pills */}
                      {availableSizes.length > 0 && (
                        <div className="space-y-1.5">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-neutral-400">
                            Sizes Available (EU):
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {availableSizes.map((sz: string) => (
                              <span
                                key={sz}
                                className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-md bg-white border border-neutral-200 text-neutral-700"
                              >
                                {sz}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-3 border-t border-neutral-200/70 flex items-center justify-between">
                        <span className="text-base font-black font-mono text-neutral-950">
                          {activePrice > 0
                            ? `Rs. ${activePrice.toLocaleString()}`
                            : 'View Sizes'}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-900 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                          View Details <ArrowRight className="w-3.5 h-3.5" />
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

      {/* 5. CRAFTSMANSHIP & ANATOMY OF A ROYAL STEP SHOE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-700">
            Crafted In Karachi
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-950 mt-1">
            Anatomy of Royal Step Footwear
          </h2>
          <p className="text-xs text-neutral-500 mt-2">
            Every pair is handcrafted from raw hide to finished welt across 24 checkpoints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 bg-white rounded-3xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-neutral-950 text-amber-300 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-black uppercase text-neutral-950">Full-Grain Leather</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              100% natural cowhide upper selected for natural breathability, rich patina, and lifetime durability.
            </p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-neutral-950 text-amber-300 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-black uppercase text-neutral-950">Memory-Cushion Insole</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              High-density padded footbed that conforms to your foot arch for comfortable 12-hour wear.
            </p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-neutral-950 text-amber-300 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-black uppercase text-neutral-950">Hand-Stitched Welt</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Reinforced wax-thread perimeter stitching ensuring soles never separate even in monsoon weather.
            </p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-neutral-950 text-amber-300 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-black uppercase text-neutral-950">Open-Parcel COD</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Inspect stitching, leather feel, and shoe size upon delivery before paying the courier rider.
            </p>
          </div>
        </div>
      </section>

      {/* 6. KARACHI RETAIL DIRECTORY */}
      <section id="stores" className="bg-[#0B0B0D] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-300">
                Visit Our Stores
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight mt-1">
                Karachi Showrooms
              </h2>
            </div>
            <Link
              href="/stores"
              className="text-xs font-bold uppercase tracking-widest text-neutral-300 hover:text-amber-300 transition"
            >
              All Outlets →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {KARACHI_STORES.map((store) => (
              <div
                key={store.name}
                className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 hover:border-amber-300/40 transition flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                    {store.tag}
                  </span>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                    {store.name}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{store.area}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-[11px] font-mono text-neutral-300">
                  <Clock className="w-3.5 h-3.5 text-amber-300" />
                  {store.timings}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
