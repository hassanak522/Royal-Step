'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import {
  ArrowRight,
  Layers,
  Award,
  Compass,
  Sparkles,
  Ruler,
  Check,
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
  { key: 'all', label: 'All Silhouettes' },
  { key: 'men', label: 'Executive & Formal' },
  { key: 'traditional', label: 'Heritage Chappals' },
  { key: 'women', label: 'Women’s Edit' },
  { key: 'kids', label: 'Junior / Kids' },
];

const ANATOMY_LAYERS = [
  {
    id: 'upper',
    code: '01 / UPPER',
    title: 'Full-Grain Burnished Cowhide',
    metric: '1.8–2.0 mm Thickness',
    summary:
      'Cut from top-grain hides that breathe naturally, resist creasing, and develop a deeper cognac or espresso patina over years of wear.',
    bullets: [
      'Hand-waxed edge burnishing on collar & quarters',
      'Vegetable-tanned reinforcement at high-stress seams',
      'No synthetic plastic top-coat peeling',
    ],
  },
  {
    id: 'footbed',
    code: '02 / FOOTBED',
    title: 'Dual-Density Memory Arch System',
    metric: '12-Hour Stand Rating',
    summary:
      'Engineered for Karachi commutes and long office days—absorbs heel strike shock while cradling the medial arch.',
    bullets: [
      'Moisture-wicking calfskin sock liner',
      'Contoured heel cup prevents slippage',
      'Rebound foam maintains loft across seasons',
    ],
  },
  {
    id: 'welt',
    code: '03 / CONSTRUCTION',
    title: 'Reinforced Welt & Traction Sole',
    metric: '24-Point QA Inspected',
    summary:
      'Combines traditional stitched-welt integrity with high-grip rubberized outsoles built for marble lobbies and wet asphalt.',
    bullets: [
      'Waxed perimeter thread resists sole separation',
      'Double-sole Kaptaan option for heritage pairs',
      'Resoleable structure extends garment lifespan',
    ],
  },
];

const FIT_CHART = [
  { eu: '40', pk: '6.5', cm: '25.4 cm', note: 'Slim / Standard' },
  { eu: '41', pk: '7.5', cm: '26.0 cm', note: 'Most Popular' },
  { eu: '42', pk: '8.0', cm: '26.7 cm', note: 'Core Stock' },
  { eu: '43', pk: '9.0', cm: '27.3 cm', note: 'Generous Toe Box' },
  { eu: '44', pk: '9.5', cm: '28.0 cm', note: 'Extended Last' },
];

export default function LandingShowcase({
  products,
}: {
  products: StorefrontProduct[];
}) {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [activeLayerId, setActiveLayerId] = useState<string>('upper');
  const [selectedEu, setSelectedEu] = useState<string>('42');

  const filteredProducts = useMemo(() => {
    if (activeTab === 'all') return products;
    const matches = products.filter((p) =>
      p.categorySlug.toLowerCase().includes(activeTab)
    );
    return matches.length > 0 ? matches : products;
  }, [products, activeTab]);

  const activeLayer =
    ANATOMY_LAYERS.find((l) => l.id === activeLayerId) || ANATOMY_LAYERS[0];

  const activeFit = FIT_CHART.find((f) => f.eu === selectedEu) || FIT_CHART[2];

  return (
    <div className="space-y-24">
      {/* INTERACTIVE CATALOG SECTION */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-amber-700">
              <Sparkles className="w-3.5 h-3.5" /> Live Neon Inventory
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-stone-900 mt-2">
              Signature Footwear Edit
            </h2>
          </div>

          {/* Filter Pills */}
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
                      : 'bg-white text-stone-700 border border-stone-200 hover:border-amber-400 hover:text-amber-800'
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
              Catalog is ready for your next drop.
            </p>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              Run <code className="font-mono text-stone-800">npx tsx prisma/seed-store.ts</code>{' '}
              to populate products, EU size variants, and warehouse stock balances.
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
            Hover any shoe card to <strong className="text-stone-900">quick-add an EU size</strong>, or open the product page for PK/CM fit conversion.
          </p>
          <Link
            href="/category/men"
            className="text-xs font-extrabold uppercase tracking-widest text-stone-900 hover:text-amber-700 flex items-center gap-1.5 shrink-0 transition"
          >
            Browse Full Collection <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* INTERACTIVE 24-POINT SHOE ANATOMY (LIGHT THEME) */}
      <section className="bg-gradient-to-br from-amber-50/80 via-[#FCFBF8] to-sky-50/70 py-20 border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-amber-700">
              Atelier Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-stone-900">
              Inside Every{' '}
              <span className="font-serif italic font-semibold text-amber-700">
                Royal Step
              </span>{' '}
              Last
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Select a construction layer to inspect how we balance heritage silhouette
              proportions with everyday Pakistani climate durability.
            </p>

            <div className="space-y-2.5">
              {ANATOMY_LAYERS.map((layer) => {
                const selected = layer.id === activeLayer.id;
                const Icon =
                  layer.id === 'upper'
                    ? Award
                    : layer.id === 'footbed'
                      ? Layers
                      : Compass;

                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                      selected
                        ? 'bg-stone-900 text-white border-stone-900 shadow-md'
                        : 'bg-white text-stone-900 border-stone-200 hover:border-amber-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          selected ? 'text-amber-300' : 'text-amber-700'
                        }`}
                      />
                      <div>
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-widest ${
                            selected ? 'text-stone-300' : 'text-stone-400'
                          }`}
                        >
                          {layer.code}
                        </span>
                        <span className="text-sm font-extrabold">{layer.title}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-stone-200/80 shadow-sm p-8 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-700">
                  {activeLayer.code}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-1">
                  {activeLayer.title}
                </h3>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-mono font-bold">
                {activeLayer.metric}
              </span>
            </div>

            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              {activeLayer.summary}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {activeLayer.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="p-4 rounded-2xl bg-[#FCFBF8] border border-stone-200/80 text-xs text-stone-700 leading-relaxed flex items-start gap-2.5"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* INTERACTIVE FIT & SIZE CALIBRATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="rounded-3xl bg-white border border-stone-200/80 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
          <div className="lg:col-span-5 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-sky-700">
              <Ruler className="w-3.5 h-3.5" /> Precision Sizing
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
              Find Your Exact Last Fit
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Tap an EU size to convert to Pakistani (PK) sizing and foot length in centimeters before checking out.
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
              <span className="text-xs text-stone-600">Local showroom scale</span>
            </div>
            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/70">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-800">
                Foot Length
              </span>
              <p className="text-3xl font-black font-mono text-stone-900 mt-1">
                {activeFit.cm}
              </p>
              <span className="text-xs text-stone-600">Heel-to-toe measurement</span>
            </div>
            <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800">
                Last Profile
              </span>
              <p className="text-lg font-extrabold text-stone-900 mt-2">
                {activeFit.note}
              </p>
              <span className="text-xs text-emerald-700 font-semibold">
                7-day free size swap
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
