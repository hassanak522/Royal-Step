'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Truck,
  MapPin,
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

const NAV_LINKS = [
  { label: 'Men', href: '/category/men' },
  { label: 'Traditional', href: '/category/traditional' },
  { label: 'Women', href: '/category/women' },
  { label: 'Kids', href: '/category/kids' },
  { label: 'Stores', href: '/stores' },
];

export default function StorefrontNavbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  const items = useCartStore((state) => state.items);
  const cartCount = mounted
    ? items.reduce((sum, item) => sum + (item.quantity || 1), 0)
    : 0;

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/category/men?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Light Top Announcement Bar */}
      <div className="bg-amber-100 text-amber-950 border-b border-amber-200/80 text-[10px] sm:text-[11px] font-medium tracking-wide py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="flex items-center gap-1.5 mx-auto sm:mx-0">
            <Truck className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span>
              Free nationwide delivery on orders over{' '}
              <strong className="text-amber-900 font-bold">Rs. 4,999</strong> • Open-Parcel COD
            </span>
          </p>
          <div className="hidden sm:flex items-center gap-4 text-stone-700 font-semibold">
            <Link href="/track" className="hover:text-amber-800 transition">
              Track Order
            </Link>
            <span className="text-amber-300">|</span>
            <Link href="/exchange" className="hover:text-amber-800 transition">
              7-Day Exchange
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-stone-200/80 shadow-sm'
            : 'bg-white border-stone-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Left: Mobile Trigger + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 -ml-2 text-stone-800 hover:bg-stone-100 rounded-full transition"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-stone-900 text-amber-300 flex items-center justify-center font-serif font-bold text-lg shadow-xs group-hover:bg-amber-700 group-hover:text-white transition-colors">
                R
              </div>
              <div className="leading-none">
                <span className="block font-extrabold text-base tracking-tight text-stone-900 uppercase">
                  Royal Step
                </span>
                <span className="block text-[9px] font-bold tracking-[0.22em] text-amber-700 uppercase mt-0.5">
                  Karachi
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs font-bold uppercase tracking-widest text-stone-700 hover:text-amber-700 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-amber-700 hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2.5 text-stone-700 hover:text-amber-700 hover:bg-amber-50 rounded-full transition"
              aria-label="Search Footwear"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              href="/wishlist"
              className="hidden sm:flex p-2.5 text-stone-700 hover:text-rose-600 hover:bg-rose-50 rounded-full transition"
              aria-label="Wishlist"
            >
              <Heart className="w-[18px] h-[18px]" />
            </Link>

            <Link
              href="/cart"
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-stone-900 hover:bg-amber-700 text-white text-xs font-bold transition shadow-xs"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span className="hidden sm:inline">Bag</span>
              <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-amber-300 text-stone-950 text-[10px] font-black flex items-center justify-center">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-stone-100 bg-white px-4 sm:px-8 py-3">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Oxfords, Kaptaan chappal, loafers, EU 42..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-stone-100 focus:bg-white border border-transparent focus:border-amber-600 text-xs outline-none transition"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-stone-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-amber-700 transition"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-100 bg-white px-6 py-5 space-y-4 shadow-lg">
            <div className="flex flex-col space-y-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-bold uppercase tracking-wider text-stone-900 hover:text-amber-700 py-1 border-b border-stone-100"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-4 pt-2 text-xs font-semibold text-stone-600">
              <Link href="/track" onClick={() => setMobileMenuOpen(false)}>
                Track Order
              </Link>
              <Link href="/exchange" onClick={() => setMobileMenuOpen(false)}>
                7-Day Exchange
              </Link>
              <Link
                href="/stores"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-700" /> Karachi Outlets
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
