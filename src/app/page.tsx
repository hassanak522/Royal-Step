import React from 'react';
import Link from 'next/link';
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
  Compass,
  Award,
  Layers,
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
      {/* 1. EDITORIAL LIFESTYLE HERO */}
      <section className="relative bg-gradient-to-br from-[#FFF8EE] via-[#FCFBF8] to-[#EEF5F9] border-b border-stone-200/80">
        <div className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-amber-200/35 blur-[110px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-sky-200/35 blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6 z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-amber-200 shadow-xs text-[11px] font-bold tracking-widest uppercase text-amber-800">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Autumn / Winter 2026 • Karachi Atelier
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight leading-[1.05] text-stone-900">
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
                className="group px-7 py-3.5 rounded-full bg-stone-900 text-white hover:bg-amber-700 text-xs font-black uppercase tracking-widest transition flex items-center gap-2 shadow-md"
              >
                Explore Footwear
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/category/traditional"
                className="px-7 py-3.5 rounded-full bg-white hover:bg-amber-50 border border-stone-300 text-xs font-bold uppercase tracking-widest text-stone-900 transition shadow-xs"
              >
                Heritage Chappals
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs font-medium text-stone-600">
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

          {/* Right Hero Lifestyle Image */}
          <div className="lg:col-span-6 z-10">
            <div className="relative rounded-3xl overflow-hidden bg-stone-100 border border-stone-200/80 shadow-xl aspect-[16/10]">
              <img
                src="/images/products/hero-banner.jpg"
                alt="Gentleman walking in Royal Step handcrafted leather Oxfords"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-stone-200/60 shadow-lg flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-amber-800">
                    Hand-Burnished Signature
                  </span>
                  <p className="text-xs font-extrabold text-stone-900">
                    Executive Oxford Leather • Cognac Brogue
                  </p>
                </div>
                <Link
                  href="/product/oxford-formal-leather"
                  className="px-4 py-2 rounded-full bg-stone-900 hover:bg-amber-600 text-white text-[10px] font-black uppercase tracking-widest transition"
                >
                  Shop Pair
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COLLECTION CARD CAROUSEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14 lg:py-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-amber-700">
              Curated Capsules
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900 mt-1">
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
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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

      {/* 3. INTERACTIVE CATALOG & FIT GUIDE */}
      <LandingShowcase products={products} />

      {/* 4. WORKSHOP CRAFTSMANSHIP BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="rounded-3xl overflow-hidden bg-amber-50/40 border border-amber-200/60 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold uppercase tracking-widest">
              <Award className="w-3.5 h-3.5" /> 24-Point Workshop QA
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
              Handcrafted in Karachi Since 2012
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Every pair of Royal Step shoes is meticulously hand-cut, burnished, and welted
              by master cobblers. We source only full-grain cowhide leather, reinforced
              with memory-foam arch supports and heavy-duty wax stitching.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-3 bg-white rounded-xl border border-amber-100">
                <span className="block text-xl font-black text-amber-900">100%</span>
                <span className="text-[10px] text-stone-500 font-bold uppercase">
                  Full-Grain Leather
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-amber-100">
                <span className="block text-xl font-black text-amber-900">24-Pt</span>
                <span className="text-[10px] text-stone-500 font-bold uppercase">
                  Quality Checks
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-md aspect-[16/9]">
              <img
                src="/images/products/craftsmanship-atelier.jpg"
                alt="Master cobbler handcrafting leather shoes in Karachi atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRUST GUARANTEES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-sky-50/60 border border-sky-200/60 space-y-3">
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

          <div className="p-6 rounded-3xl bg-emerald-50/60 border border-emerald-200/60 space-y-3">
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

          <div className="p-6 rounded-3xl bg-amber-50/60 border border-amber-200/60 space-y-3">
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

      {/* 6. RETAIL SHOWROOM BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="rounded-3xl overflow-hidden border border-stone-200 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-stone-100 shadow-md aspect-[16/9]">
              <img
                src="/images/products/store-front.jpg"
                alt="Royal Step Clifton flagship showroom in Karachi"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-800 text-[10px] font-extrabold uppercase tracking-widest">
              <MapPin className="w-3.5 h-3.5" /> 4 Karachi Locations
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
              Experience In-Store Fitting
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Walk into any of our 4 Karachi showrooms to try on different lasts, consult
              with fit specialists, or handle exchanges directly.
            </p>
            <div className="space-y-2 text-xs font-semibold text-stone-700">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Clifton Flagship (Block 5)
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Tariq Road Outlet (PECHS)
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Saddar Heritage Store
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Gulshan-e-Iqbal Store
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. QUICK SHOWROOM CARDS */}
      <section id="stores" className="bg-white border-t border-stone-200/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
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
