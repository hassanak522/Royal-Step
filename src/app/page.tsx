import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import LandingShowcase, { type StorefrontProduct } from '@/components/LandingShowcase';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  RefreshCw,
  Truck,
  MapPin,
  Sparkles,
  CheckCircle2,
  Clock,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

const COLLECTIONS = [
  {
    title: 'Executive Formals',
    subtitle: 'Hand-burnished Oxfords, Derbies & boardroom silhouettes',
    tag: 'Signature Line',
    image: '/images/products/oxford.jpg',
    href: '/category/men?sub=oxfords',
    meta: 'Full-Grain Cowhide',
  },
  {
    title: 'Heritage Kaptaan',
    subtitle: 'Authentic Peshawari & double-sole chappal craftsmanship',
    tag: 'Artisan Heritage',
    image: '/images/products/kaptaan.jpg',
    href: '/category/traditional',
    meta: 'Hand-Stitched Welt',
  },
  {
    title: 'Smart Loafers',
    subtitle: 'Supple suede & penny slip-ons for effortless transitions',
    tag: 'All-Day Comfort',
    image: '/images/products/loafer.jpg',
    href: '/category/men?sub=loafers',
    meta: 'Memory Arch Insole',
  },
  {
    title: 'Urban Sneakers',
    subtitle: 'Minimalist perforated calfskin court profiles',
    tag: 'New Drop',
    image: '/images/products/sneaker.jpg',
    href: '/category/men?sub=sneakers',
    meta: 'Gum Traction Sole',
  },
];

const KARACHI_STORES = [
  {
    name: 'Clifton Flagship Lounge',
    area: 'Block 5, Near Park Towers, Clifton, Karachi',
    timings: '12:00 PM – 11:30 PM',
    tag: 'Flagship Showroom',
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

function getProductImage(slug: string): string {
  const s = slug.toLowerCase();
  if (s.includes('peshawari') || s.includes('kaptaan') || s.includes('chappal')) {
    return '/images/products/kaptaan.jpg';
  }
  if (s.includes('loafer')) return '/images/products/loafer.jpg';
  if (s.includes('sneaker')) return '/images/products/sneaker.jpg';
  return '/images/products/oxford.jpg';
}

export default async function HomePage() {
  let products: StorefrontProduct[] = [];

  try {
    const dbProducts = await prisma.product.findMany({
      where: { active: true },
      include: {
        Category: true,
        variants: {
          where: { active: true },
          orderBy: { price: 'asc' },
        },
      },
      take: 8,
      orderBy: { createdAt: 'desc' },
    });

    products = dbProducts.map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      description: p.description,
      categoryName: p.Category?.name || 'Footwear',
      categorySlug: p.Category?.slug || 'men',
      image: getProductImage(p.slug),
      variants: (p.variants || []).map((v) => ({
        id: v.id,
        size: v.size,
        color: v.color,
        price: Number(v.price),
        sku: v.sku,
      })),
    }));
  } catch (error) {
    console.error('Database fetch warning on HomePage:', error);
  }

  return (
    <div className="bg-[#FAF9F6] text-neutral-950 overflow-x-clip">
      {/* 1. SPLIT EDITORIAL HERO */}
      <section className="relative bg-[#0B0B0D] text-white border-b border-neutral-800/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-10 w-[560px] h-[560px] rounded-full bg-amber-500/12 blur-[130px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold tracking-widest uppercase text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Autumn / Winter 2026 • Karachi Atelier
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.03]">
              Crafted for Every{' '}
              <span className="font-serif italic font-semibold text-amber-300">
                Stride
              </span>{' '}
              You Command.
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
              Full-grain Oxford dress shoes, hand-stitched Kaptaan chappals, and cushioned
              everyday silhouettes—built for Pakistan’s roads with open-parcel COD inspection.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#catalog"
                className="group px-7 py-4 rounded-full bg-white text-neutral-950 hover:bg-amber-300 text-xs font-black uppercase tracking-widest transition flex items-center gap-2 shadow-lg"
              >
                Explore Footwear
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/category/traditional"
                className="px-7 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-widest text-white transition"
              >
                Heritage Chappals
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-xs text-neutral-400">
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
                Free Delivery Rs. 4,999+
              </span>
            </div>
          </div>

          {/* Right Editorial Footwear Collage */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <Link
              href="/product/oxford-formal-leather"
              className="group col-span-12 relative rounded-3xl overflow-hidden bg-neutral-900 border border-white/10 aspect-[16/10]"
            >
              <Image
                src="/images/products/oxford.jpg"
                alt="Executive Oxford Leather"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                    Flagship Formal
                  </span>
                  <p className="text-lg font-extrabold text-white">
                    Executive Oxford Leather
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-white text-neutral-950 text-xs font-mono font-black">
                  Rs. 7,500
                </span>
              </div>
            </Link>

            <Link
              href="/category/traditional"
              className="group col-span-6 relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 aspect-[4/3]"
            >
              <Image
                src="/images/products/kaptaan.jpg"
                alt="Kaptaan Peshawari Chappal"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <span className="absolute bottom-3 left-3.5 text-xs font-extrabold text-white">
                Kaptaan Chappal
              </span>
            </Link>

            <Link
              href="/category/men?sub=sneakers"
              className="group col-span-6 relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 aspect-[4/3]"
            >
              <Image
                src="/images/products/sneaker.jpg"
                alt="Urban Leather Sneaker"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <span className="absolute bottom-3 left-3.5 text-xs font-extrabold text-white">
                Urban Sneakers
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FULL-BLEED COLLECTION CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-amber-800">
              Curated Capsules
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 mt-1">
              Shop by Silhouette
            </h2>
          </div>
          <Link
            href="/category/men"
            className="text-xs font-extrabold uppercase tracking-wider text-neutral-900 hover:text-amber-800 flex items-center gap-1.5"
          >
            All Categories <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.title}
              href={col.href}
              className="group relative rounded-3xl overflow-hidden bg-neutral-950 aspect-[4/5] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <Image
                src={col.image}
                alt={col.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />

              <div className="relative h-full p-6 flex flex-col justify-between text-white">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-amber-200">
                    {col.tag}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white text-neutral-950 flex items-center justify-center group-hover:bg-amber-300 transition">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-300">
                    {col.meta}
                  </span>
                  <h3 className="text-2xl font-extrabold tracking-tight">
                    {col.title}
                  </h3>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {col.subtitle}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE CATALOG, CRAFT ANATOMY & FIT CALIBRATOR */}
      <LandingShowcase products={products} />

      {/* 4. SERVICE GUARANTEES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-3xl bg-white border border-neutral-200/80 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-neutral-950 text-amber-300 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide">
              Nationwide Express Dispatch
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Tracked shipping across Karachi, Lahore, Islamabad, and 200+ cities. Free above Rs. 4,999.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-white border border-neutral-200/80 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-neutral-950 text-amber-300 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide">
              Open-Parcel COD Inspection
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Verify leather grain, stitching, and size at delivery before paying cash to the rider.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-white border border-neutral-200/80 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-neutral-950 text-amber-300 flex items-center justify-center">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide">
              7-Day Hassle-Free Exchange
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Request an online swap in seconds or exchange directly at any Karachi showroom.
            </p>
          </div>
        </div>
      </section>

      {/* 5. KARACHI SHOWROOMS */}
      <section id="stores" className="bg-[#0B0B0D] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-amber-300">
                Try On In Person
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight mt-1">
                Karachi Retail Lounges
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
