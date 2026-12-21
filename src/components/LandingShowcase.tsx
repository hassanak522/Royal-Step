'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import {
  ArrowRight,
  Sparkles,
  Ruler,
  Footprints,
  Feather,
  Zap,
} from 'lucide-react';

export interface StorefrontProduct {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  categoryName: string;
  categorySlug: string;
  image: string;
  variants: Array<{
    id: string;
    size: string;
    color: string;
    price: number;
    sku: string;
  }>;
}

const FILTER_TABS = [
  { key: 'all', label: 'All Pairs' },
  { key: 'men', label: 'Men Casuals & Joggers' },
  { key: 'traditional', label: 'Slides & Straps' },
  { key: 'women', label: 'Women' },
  { key: 'kids', label: 'Kids' },
];

const COMFORT_PILLARS = [
  {
    id: 'joggers',
    badge: 'DAILY RUNNERS',
    title: 'Responsive Jogger Cushioning',
    subtitle: 'Built for walks, commutes, and long hours on concrete',
    cardClass: 'bg-sky-50/80 border-sky-200/80',
    badgeClass: 'bg-sky-100 text-sky-900',
    points: [
      'Shock-absorbing midsole reduces heel fatigue',
      'Breathable uppers keep airflow steady in warm weather',
      'Easy to pair with joggers, cargos, or shorts',
    ],
  },
  {
    id: 'slipons',
    badge: 'CASUAL SLIP-ONS',
    title: 'Zero-Lace Comfort & Flex',
    subtitle: 'Structured enough for smart-casual plans, soft enough for errands',
    cardClass: 'bg-amber-50/80 border-amber-200/80',
    badgeClass: 'bg-amber-100 text-amber-900',
    points: [
      'Flexible outsole bends naturally with your stride',
      'Padded collar prevents ankle rub out of the box',
      'Neutral colorways that match most wardrobes',
    ],
  },
  {
    id: 'grip',
    badge: 'TRACTION & FIT',
    title: 'Everyday Grip & Predictable Sizing',
    subtitle: 'Consistent EU lasts so reorders fit the same way',
    cardClass: 'bg-emerald-50/80 border-emerald-200/80',
    badgeClass: 'bg-emerald-100 text-emerald-900',
    points: [
      'High-wear rubber pods for wet pavements',
      'Clear EU-to-PK and CM length guidance',
      'Backed by open-parcel COD and 7-day exchanges',
    ],
  },
];

const FIT_CHART = [
  { eu: '40', pk: '6.5', cm: '25.4 cm', note: 'Snug Casual' },
  { eu: '41', pk: '7.5', cm: '26.0 cm', note: 'Popular Jogger' },
  { eu: '42', pk: '8.0', cm: '26.7 cm', note: 'Core Stock' },
  { eu: '43', pk: '9.0', cm: '27.3 cm', note: 'Roomy Toe Box' },
  { eu: '44', pk: '9.5', cm: '28.0 cm', note: 'Extended Size' },
];

export default function LandingShowcase({
  products,
}: {
  products: StorefrontProduct[];
}) {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedEu, setSelectedEu] = useState<string>('42');

  const filteredProducts = useMemo(() => {
    if (activeTab === 'all') return products;
    const matches = products.filter((p) =>
      p.categorySlug.toLowerCase().includes(activeTab)
    );
    return matches.length > 0 ? matches : products;
  }, [products, activeTab]);

  const activeFit = FIT_CHART.find((f) => f.eu === selectedEu) || FIT_CHART[2];

  return (
    <div className="space-y-20">
      {/* LIVE CATALOG */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-sky-700">
              <Sparkles className="w-3.5 h-3.5" /> In-Stock Selection
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-stone-900 mt-2">
              Trending Casuals &amp; Joggers
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-stone-900 text-white shadow-sm'
                      : 'bg-white text-stone-700 border border-stone-200 hover:border-sky-400 hover:text-sky-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-dashed border-stone-300 p-14 text-center space-y-2">
            <p className="text-base font-extrabold text-stone-900">
              No items in this view yet.
            </p>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              Run <code className="font-mono text-stone-800">npx tsx prisma/seed-store.ts</code>{' '}
              to populate products and EU size variants.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                slug={product.slug}
                description={product.description}
                categoryName={product.categoryName}
                image={product.image}
                variants={product.variants}
              />
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl bg-white border border-stone-200/80 px-6 py-5 shadow-xs">
          <p className="text-xs text-stone-600">
            Hover any card to <strong className="text-stone-900">quick-add an EU size</strong>, or open the product page for full stock details.
          </p>
          <Link
            href="/category/men"
            className="text-xs font-extrabold uppercase tracking-widest text-stone-900 hover:text-amber-700 flex items-center gap-1.5 shrink-0 transition"
          >
            Browse Full Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* COMFORT & FIT PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMFORT_PILLARS.map((pillar, idx) => {
            const Icon = idx === 0 ? Zap : idx === 1 ? Feather : Footprints;
            return (
              <div
                key={pillar.id}
                className={`rounded-3xl border p-7 space-y-4 ${pillar.cardClass}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${pillar.badgeClass}`}
                  >
                    {pillar.badge}
                  </span>
                  <Icon className="w-5 h-5 text-stone-700" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-stone-900">{pillar.title}</h3>
                  <p className="text-xs text-stone-600 mt-1">{pillar.subtitle}</p>
                </div>
                <ul className="space-y-2 text-xs text-stone-700 pt-2 border-t border-stone-200/60">
                  {pillar.points.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* SIZE & FIT QUICK CHECK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="rounded-3xl bg-white border border-stone-200/80 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
          <div className="lg:col-span-5 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-sky-700">
              <Ruler className="w-3.5 h-3.5" /> Fit Guide
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
              Check Your Size Before Ordering
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Select an EU size to see the PK equivalent and foot length in centimeters.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {FIT_CHART.map((row) => (
                <button
                  key={row.eu}
                  type="button"
                  onClick={() => setSelectedEu(row.eu)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${
                    selectedEu === row.eu
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'bg-stone-100 text-stone-800 hover:bg-amber-100 hover:text-amber-900'
                  }`}
                >
                  EU {row.eu}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200/70">
              <span className="text-[10px] font-bold uppercase tracking-widest text-sky-800">
                PK Equivalent
              </span>
              <p className="text-3xl font-black font-mono text-stone-900 mt-1">
                {activeFit.pk}
              </p>
              <span className="text-xs text-stone-600">Local size scale</span>
            </div>
            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/70">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-800">
                Foot Length
              </span>
              <p className="text-3xl font-black font-mono text-stone-900 mt-1">
                {activeFit.cm}
              </p>
              <span className="text-xs text-stone-600">Heel to toe</span>
            </div>
            <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800">
                Fit Note
              </span>
              <p className="text-lg font-extrabold text-stone-900 mt-2">
                {activeFit.note}
              </p>
              <span className="text-xs text-emerald-700 font-semibold">
                7-day exchange
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
