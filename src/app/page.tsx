import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  RefreshCw,
  Truck,
  MapPin,
  Sparkles,
  Award,
  CheckCircle2,
  Clock,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

const COLLECTIONS = [
  {
    title: 'Executive Formals',
    subtitle: 'Full-grain Oxfords, Derbies & Monk Straps',
    tag: 'Signature Line',
    href: '/category/men?sub=oxfords',
    tone: 'from-neutral-950 via-neutral-900 to-stone-800',
    accent: 'text-amber-300',
  },
  {
    title: 'Heritage Chappals',
    subtitle: 'Hand-stitched Kaptaan & Peshawari classics',
    tag: 'Artisan Made',
    href: '/category/traditional',
    tone: 'from-stone-900 via-amber-950 to-neutral-950',
    accent: 'text-amber-400',
  },
  {
    title: 'Modern Loafers',
    subtitle: 'Unlined suede & cushioned penny loafers',
    tag: 'All-Day Comfort',
    href: '/category/men?sub=loafers',
    tone: 'from-zinc-900 via-neutral-800 to-zinc-950',
    accent: 'text-stone-300',
  },
  {
    title: 'Urban Sneakers',
    subtitle: 'Minimalist leather runners & court styles',
    tag: 'New Drop',
    href: '/category/men?sub=sneakers',
    tone: 'from-slate-950 via-neutral-900 to-slate-900',
    accent: 'text-amber-200',
  },
];

const QUICK_CATEGORIES = [
  { label: 'Men’s Formals', href: '/category/men?sub=oxfords', count: '24+ Styles' },
  { label: 'Kaptaan & Peshawari', href: '/category/traditional', count: '18+ Styles' },
  { label: 'Women’s Edit', href: '/category/women', count: 'New Season' },
  { label: 'Junior / Kids', href: '/category/kids', count: 'School & Play' },
  { label: 'Leather Care & Belts', href: '/category/accessories', count: 'Essentials' },
  { label: 'Value Deals', href: '/category/sale', count: 'Up to 30% Off' },
];

const KARACHI_STORES = [
  {
    name: 'Clifton Flagship',
    area: 'Block 5, Near Park Towers, Clifton, Karachi',
    timings: '12:00 PM – 11:30 PM',
    tag: 'Flagship Lounge',
  },
  {
    name: 'Tariq Road Outlet',
    area: 'Main Tariq Road, PECHS Block 2, Karachi',
    timings: '12:00 PM – 11:30 PM',
    tag: 'High Street',
  },
  {
    name: 'Saddar Heritage Store',
    area: 'Zaibunnisa Street, Saddar, Karachi',
    timings: '11:00 AM – 10:00 PM',
    tag: 'Est. Showroom',
  },
  {
    name: 'Gulshan-e-Iqbal Store',
    area: 'Main Rashid Minhas Road, Block 6, Karachi',
    timings: '12:00 PM – 11:30 PM',
    tag: 'Family Outlet',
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

  return (
    <div className="overflow-x-clip">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative bg-[#0B0B0D] text-white border-b border-neutral-800/80">
        {/* Subtle Radial Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[620px] h-[620px] rounded-full bg-amber-500/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-10 w-[400px] h-[400px] rounded-full bg-stone-400/5 blur-[100px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-[11px] font-semibold tracking-widest uppercase text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Autumn / Winter 2026 Collection
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.03]">
              Engineered for Presence.{' '}
              <span className="font-serif italic font-semibold text-amber-300">
                Built to Last.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-300/90 max-w-xl leading-relaxed font-normal">
              From hand-burnished full-grain leather Oxfords to double-sole Kaptaan
              chappals—experience footwear crafted in Karachi with memory-foam footbeds
              and open-parcel nationwide delivery.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/category/men"
                className="group px-8 py-4 bg-white text-neutral-950 hover:bg-amber-300 rounded-full text-xs font-extrabold uppercase tracking-widest transition-all duration-300 flex items-center gap-2.5 shadow-lg shadow-white/5"
              >
                Shop Men’s Edit
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/category/traditional"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/15 rounded-full text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 backdrop-blur-sm"
              >
                Traditional Chappals
              </Link>
            </div>

            {/* Subtle Proof Row */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-neutral-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Open-Parcel COD Check
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                7-Day Instant Exchange
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Free Shipping Rs. 4,999+
              </span>
            </div>
          </div>

          {/* Right Floating Craftsmanship Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 backdrop-blur-xl p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300">
                  Atelier Standard
                </span>
                <Award className="w-5 h-5 text-amber-300" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight leading-snug">
                  100% Full-Grain Cowhide &amp; Hand-Stitched Welts
                </h2>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Every pair passes a 24-point workshop inspection for sole adhesion,
                  breathable leather lining, and symmetrical finishing before leaving Karachi.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                <div className="p-3 rounded-2xl bg-black/30 text-center">
                  <span className="block text-xl font-extrabold text-white">04</span>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    Showrooms
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-black/30 text-center">
                  <span className="block text-xl font-extrabold text-white">24-pt</span>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    QA Check
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-black/30 text-center">
                  <span className="block text-xl font-extrabold text-white">200+</span>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                    PK Cities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HORIZONTAL QUICK-CATEGORY STRIP */}
      <section className="bg-white border-b border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 overflow-x-auto">
          <div className="flex items-center justify-between gap-3 min-w-max">
            {QUICK_CATEGORIES.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex items-center gap-3 px-4 py-2.5 rounded-full bg-neutral-50 hover:bg-neutral-950 border border-neutral-200/80 hover:border-neutral-950 transition-all duration-200"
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

      {/* 3. BENTO COLLECTION SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-700">
              Curated Capsules
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 mt-1">
              Shop by Occasion
            </h2>
          </div>
          <Link
            href="/category/men"
            className="text-xs font-extrabold uppercase tracking-wider text-neutral-900 hover:text-amber-700 transition flex items-center gap-1.5"
          >
            Explore All Footwear <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.title}
              href={col.href}
              className={`group relative rounded-3xl p-7 min-h-[260px] flex flex-col justify-between bg-gradient-to-br ${col.tone} text-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-bold uppercase tracking-[0.18em] ${col.accent}`}
                >
                  {col.tag}
                </span>
                <span className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-amber-300 group-hover:text-neutral-950 flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="space-y-1.5 pt-12">
                <h3 className="text-2xl font-extrabold tracking-tight">{col.title}</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">{col.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. TRENDING FOOTWEAR GRID (Live Neon DB Catalog) */}
      <section className="bg-white py-16 lg:py-20 border-y border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-neutral-400">
                Latest Arrivals
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 mt-1">
                Trending This Season
              </h2>
            </div>
            <Link
              href="/category/men"
              className="text-xs font-extrabold uppercase tracking-wider text-neutral-900 hover:text-amber-700 transition flex items-center gap-1.5"
            >
              View Full Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="text-center py-16 bg-neutral-50 rounded-3xl border border-dashed border-neutral-300">
              <p className="text-sm font-bold text-neutral-800">
                Your catalog is ready for products.
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Run your seed script to display live shoes, EU sizes, and pricing here.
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
                    {/* Image Canvas */}
                    <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden">
                      <Image
                        src="/placeholder.png"
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-wider text-neutral-900 shadow-xs">
                        {product.Category?.name || 'Footwear'}
                      </span>
                    </div>

                    {/* Product Info */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="text-sm font-extrabold text-neutral-950 group-hover:text-amber-700 transition line-clamp-1">
                          {product.title}
                        </h3>
                        <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2 leading-relaxed">
                          {product.description ||
                            'Handcrafted leather footwear engineered for lasting comfort.'}
                        </p>
                      </div>

                      {/* Size Preview Pills */}
                      {availableSizes.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {availableSizes.map((sz: string) => (
                            <span
                              key={sz}
                              className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-white border border-neutral-200 text-neutral-600"
                            >
                              {sz}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="pt-3 border-t border-neutral-200/70 flex items-center justify-between">
                        <span className="text-base font-black font-mono text-neutral-950">
                          {activePrice > 0
                            ? `Rs. ${activePrice.toLocaleString()}`
                            : 'View Sizes'}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-900 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                          Shop <ArrowRight className="w-3.5 h-3.5" />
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

      {/* 5. VALUE & SERVICE GUARANTEES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-3xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-neutral-950 text-amber-300 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-neutral-950">
              Nationwide Express Courier
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Tracked Leopards Courier dispatch to Karachi, Lahore, Islamabad, and 200+
              cities. Free shipping on all orders above Rs. 4,999.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-neutral-950 text-amber-300 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-neutral-950">
              Open-Parcel COD Inspection
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Check leather grain, stitching, and size fit right at your doorstep before
              paying cash to the delivery rider.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-white border border-neutral-200/80 shadow-xs space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-neutral-950 text-amber-300 flex items-center justify-center">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-neutral-950">
              7-Day Hassle-Free Exchange
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Need a different EU size? Request an online swap in seconds or exchange
              instantly at any of our 4 Karachi outlets.
            </p>
          </div>
        </div>
      </section>

      {/* 6. KARACHI SHOWROOM DIRECTORY */}
      <section id="stores" className="bg-[#0B0B0D] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-300">
                Experience In Person
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight mt-1">
                Our Karachi Retail Lounges
              </h2>
            </div>
            <Link
              href="/stores"
              className="text-xs font-bold uppercase tracking-widest text-neutral-300 hover:text-amber-300 transition"
            >
              Get Directions →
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
