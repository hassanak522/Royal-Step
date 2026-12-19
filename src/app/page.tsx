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
    pillStyle: 'bg-amber-100 text-amber-900',
  },
  {
    title: 'Heritage Kaptaan',
    subtitle: 'Authentic Peshawari & double-sole chappal craftsmanship',
    tag: 'Artisan Heritage',
    image: '/images/products/kaptaan.jpg',
    href: '/category/traditional',
    meta: 'Hand-Stitched Welt',
    pillStyle: 'bg-orange-100 text-orange-900',
  },
  {
    title: 'Smart Loafers',
    subtitle: 'Supple suede & penny slip-ons for effortless transitions',
    tag: 'All-Day Comfort',
    image: '/images/products/loafer.jpg',
    href: '/category/men?sub=loafers',
    meta: 'Memory Arch Insole',
    pillStyle: 'bg-sky-100 text-sky-900',
  },
  {
    title: 'Urban Sneakers',
    subtitle: 'Minimalist perforated calfskin court profiles',
    tag: 'New Drop',
    image: '/images/products/sneaker.jpg',
    href: '/category/men?sub=sneakers',
    meta: 'Gum Traction Sole',
    pillStyle: 'bg-emerald-100 text-emerald-900',
  },
];

const KARACHI_STORES = [
  {
    name: 'Clifton Flagship Lounge',
    area: 'Block 5, Near Park Towers, Clifton, Karachi',
    timings: '12:00 PM – 11:30 PM',
    tag: 'Flagship Showroom',
    accent: 'bg-amber-100 text-amber-900',
    cardBg: 'bg-amber-50/60 border-amber-200/70',
  },
  {
    name: 'Tariq Road Outlet',
    area: 'Main Tariq Road, PECHS Block 2, Karachi',
    timings: '12:00 PM – 11:30 PM',
    tag: 'High Street',
    accent: 'bg-sky-100 text-sky-900',
    cardBg: 'bg-sky-50/60 border-sky-200/70',
  },
  {
    name: 'Saddar Heritage Store',
    area: 'Zaibunnisa Street, Saddar, Karachi',
    timings: '11:00 AM – 10:00 PM',
    tag: 'Est. Showroom',
    accent: 'bg-orange-100 text-orange-900',
    cardBg: 'bg-orange-50/60 border-orange-200/70',
  },
  {
    name: 'Gulshan-e-Iqbal Store',
    area: 'Main Rashid Minhas Road, Block 6, Karachi',
    timings: '12:00 PM – 11:30 PM',
    tag: 'Family Outlet',
    accent: 'bg-emerald-100 text-emerald-900',
    cardBg: 'bg-emerald-50/60 border-emerald-200/70',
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
    <div className="bg-[#FCFBF8] text-stone-900 overflow-x-clip">
      {/* 1. LIGHT EDITORIAL HERO */}
      <section className="relative bg-gradient-to-br from-[#FFF8EE] via-[#FCFBF8] to-[#EEF5F9] border-b border-stone-200/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-amber-200/35 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-sky-200/35 blur-[100px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-amber-200 shadow-xs text-[11px] font-bold tracking-widest uppercase text-amber-800">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Autumn / Winter 2026 • Karachi Atelier
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.04] text-stone-900">
              Crafted for Every{' '}
              <span className="font-serif italic font-semibold text-amber-700">
                Stride
              </span>{' '}
              You Command.
            </h1>

            <p className="text-sm sm:text-base text-stone-600 max-w-xl leading-relaxed">
              Full-grain Oxford dress shoes, hand-stitched Kaptaan chappals, and cushioned
              everyday silhouettes—built for Pakistan’s roads with open-parcel COD inspection.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#catalog"
                className="group px-7 py-4 rounded-full bg-stone-900 text-white hover:bg-amber-700 text-xs font-black uppercase tracking-widest transition flex items-center gap-2 shadow-md shadow-stone-900/10"
              >
                Explore Footwear
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/category/traditional"
                className="px-7 py-4 rounded-full bg-white hover:bg-amber-50 border border-stone-300 text-xs font-bold uppercase tracking-widest text-stone-900 transition shadow-xs"
              >
                Heritage Chappals
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-xs font-medium text-stone-600">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Open-Parcel COD Check
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-sky-600" />
                7-Day Instant Exchange
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                Free Delivery Rs. 4,999+
              </span>
            </div>
          </div>

          {/* Right Light Footwear Collage */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <Link
              href="/product/oxford-formal-leather"
              className="group col-span-12 relative rounded-3xl overflow-hidden bg-white border border-stone-200/80 shadow-lg shadow-stone-900/5 aspect-[16/10]"
            >
              <Image
                src="/images/products/oxford.jpg"
                alt="Executive Oxford Leather"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/65 via-stone-900/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-300 text-stone-950 text-[10px] font-extrabold uppercase tracking-wider mb-1">
                    Flagship Formal
                  </span>
                  <p className="text-lg font-extrabold text-white drop-shadow-xs">
                    Executive Oxford Leather
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-white text-stone-950 text-xs font-mono font-black shadow-sm">
                  Rs. 7,500
                </span>
              </div>
            </Link>

            <Link
              href="/category/traditional"
              className="group col-span-6 relative rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-sm aspect-[4/3]"
            >
              <Image
                src="/images/products/kaptaan.jpg"
                alt="Kaptaan Peshawari Chappal"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
              <span className="absolute bottom-3 left-3.5 text-xs font-extrabold text-white">
                Kaptaan Chappal
              </span>
            </Link>

            <Link
              href="/category/men?sub=sneakers"
              className="group col-span-6 relative rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-sm aspect-[4/3]"
            >
              <Image
                src="/images/products/sneaker.jpg"
                alt="Urban Leather Sneaker"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
              <span className="absolute bottom-3 left-3.5 text-xs font-extrabold text-white">
                Urban Sneakers
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. BRIGHT COLLECTION CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-amber-700">
              Curated Capsules
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 mt-1">
              Shop by Silhouette
            </h2>
          </div>
          <Link
            href="/category/men"
            className="text-xs font-extrabold uppercase tracking-wider text-stone-900 hover:text-amber-700 flex items-center gap-1.5"
          >
            All Categories <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.title}
              href={col.href}
              className="group bg-white rounded-3xl overflow-hidden border border-stone-200/80 hover:border-amber-400 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-xs ${col.pillStyle}`}
                >
                  {col.tag}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-400">
                    {col.meta}
                  </span>
                  <h3 className="text-lg font-extrabold text-stone-900 group-hover:text-amber-700 transition mt-0.5">
                    {col.title}
                  </h3>
                  <p className="text-xs text-stone-500 leading-relaxed mt-1">
                    {col.subtitle}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-stone-900">
                  <span>Explore Line</span>
                  <span className="w-7 h-7 rounded-full bg-stone-100 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE CATALOG, CRAFT ANATOMY & FIT CALIBRATOR */}
      <LandingShowcase products={products} />

      {/* 4. COLORFUL SERVICE GUARANTEES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-3xl bg-sky-50/70 border border-sky-200/70 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-600 text-white flex items-center justify-center shadow-xs">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-stone-900">
              Nationwide Express Dispatch
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Tracked shipping across Karachi, Lahore, Islamabad, and 200+ cities. Free above Rs. 4,999.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-emerald-50/70 border border-emerald-200/70 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-stone-900">
              Open-Parcel COD Inspection
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Verify leather grain, stitching, and size at delivery before paying cash to the rider.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-amber-50/70 border border-amber-200/70 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-xs">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-stone-900">
              7-Day Hassle-Free Exchange
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Request an online swap in seconds or exchange directly at any Karachi showroom.
            </p>
          </div>
        </div>
      </section>

      {/* 5. LIGHT KARACHI SHOWROOMS */}
      <section id="stores" className="bg-white border-t border-stone-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-amber-700">
                Try On In Person
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-stone-900 mt-1">
                Karachi Retail Lounges
              </h2>
            </div>
            <Link
              href="/stores"
              className="text-xs font-bold uppercase tracking-widest text-stone-800 hover:text-amber-700 transition"
            >
              All Outlets →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {KARACHI_STORES.map((store) => (
              <div
                key={store.name}
                className={`p-6 rounded-3xl border hover:shadow-md transition flex flex-col justify-between space-y-5 ${store.cardBg}`}
              >
                <div className="space-y-3">
                  <span
                    className={`inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${store.accent}`}
                  >
                    {store.tag}
                  </span>
                  <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
                    {store.name}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{store.area}</p>
                </div>

                <div className="pt-4 border-t border-stone-200/70 flex items-center gap-2 text-[11px] font-mono text-stone-700">
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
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
