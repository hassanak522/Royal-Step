'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import {
  ShoppingBag,
  Search,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  Truck,
  MapPin,
} from 'lucide-react';

const NAV_MENU = [
  {
    label: 'New In',
    href: '/category/new-arrivals',
    featured: true,
    columns: [
      {
        title: 'Latest Drops',
        links: [
          { name: 'Fresh Arrivals 2026', href: '/category/new-arrivals' },
          { name: 'The Festive & Wedding Edit', href: '/category/festive' },
          { name: 'Online Exclusives', href: '/category/exclusives' },
        ],
      },
    ],
  },
  {
    label: 'Men',
    href: '/category/men',
    columns: [
      {
        title: 'Formal & Office',
        links: [
          { name: 'Executive Oxfords', href: '/category/men?sub=oxfords' },
          { name: 'Classic Derbies', href: '/category/men?sub=derbies' },
          { name: 'Monk Straps', href: '/category/men?sub=monk-straps' },
          { name: 'Dress Loafers', href: '/category/men?sub=loafers' },
        ],
      },
      {
        title: 'Traditional & Heritage',
        links: [
          { name: 'Double-Sole Kaptaan', href: '/category/traditional?sub=kaptaan' },
          { name: 'Handcrafted Peshawari', href: '/category/traditional?sub=peshawari' },
          { name: 'Charsadda Classics', href: '/category/traditional?sub=charsadda' },
        ],
      },
      {
        title: 'Casual & Active',
        links: [
          { name: 'Everyday Moccasins', href: '/category/men?sub=moccasins' },
          { name: 'Urban Sneakers', href: '/category/men?sub=sneakers' },
          { name: 'Leather Sandals & Slides', href: '/category/men?sub=sandals' },
        ],
      },
    ],
  },
  {
    label: 'Women',
    href: '/category/women',
    columns: [
      {
        title: 'Footwear Styles',
        links: [
          { name: 'Signature Heels & Pumps', href: '/category/women?sub=heels' },
          { name: 'Everyday Flats & Mules', href: '/category/women?sub=flats' },
          { name: 'Handcrafted Khussas', href: '/category/women?sub=khussas' },
          { name: 'Active Sneakers', href: '/category/women?sub=sneakers' },
        ],
      },
    ],
  },
  {
    label: 'Kids',
    href: '/category/kids',
    columns: [
      {
        title: 'Junior Collection',
        links: [
          { name: 'Boys Footwear', href: '/category/kids?sub=boys' },
          { name: 'Girls Footwear', href: '/category/kids?sub=girls' },
          { name: 'School Essentials', href: '/category/kids?sub=school' },
        ],
      },
    ],
  },
  {
    label: 'Bags & Care',
    href: '/category/accessories',
    columns: [
      {
        title: 'Leather Goods',
        links: [
          { name: 'Full-Grain Belts', href: '/category/accessories?sub=belts' },
          { name: 'Bi-Fold Wallets', href: '/category/accessories?sub=wallets' },
          { name: 'Shoe Care & Polish Kits', href: '/category/accessories?sub=care' },
        ],
      },
    ],
  },
  {
    label: 'Value Deals',
    href: '/category/sale',
    highlight: true,
    columns: [],
  },
];

export default function StorefrontNavbar() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200 font-sans">
      {/* Top Customer Utility Bar */}
      <div className="bg-neutral-950 text-white text-[11px] py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
          <p className="font-medium tracking-wide text-center sm:text-left">
            Free Nationwide Delivery on Orders Above Rs. 4,999 &bull; Open-Parcel COD Inspection
          </p>
          <div className="flex items-center gap-4 text-neutral-300 font-semibold">
            <Link href="/track" className="hover:text-white flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-amber-400" /> Track Order
            </Link>
            <span className="text-neutral-700">|</span>
            <Link href="/policies#stores" className="hover:text-white flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" /> Karachi Stores
            </Link>
            <span className="text-neutral-700">|</span>
            <Link href="/exchange" className="hover:text-white">
              7-Day Exchange
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header: Logo, Search & Customer Actions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-neutral-800"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo */}
        <Link href="/" className="flex flex-col">
          <span className="font-black text-2xl uppercase tracking-tighter text-neutral-950 leading-none">
            Royal Step
          </span>
          <span className="text-[9px] uppercase tracking-[0.22em] text-neutral-500 font-bold mt-0.5">
            Crafted Footwear
          </span>
        </Link>

        {/* Desktop Search Bar */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-md relative mx-6"
        >
          <input
            type="text"
            placeholder="Search Oxfords, Kaptaan chappals, sneakers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-4 pr-10 py-2 text-xs bg-neutral-100 border border-transparent focus:border-neutral-900 focus:bg-white rounded-full outline-none transition"
          />
          <button
            type="submit"
            className="absolute right-3 top-2 text-neutral-500 hover:text-neutral-900"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* Customer Account, Wishlist & Bag */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/account"
            className="flex flex-col items-center text-neutral-700 hover:text-neutral-950 transition"
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-bold hidden sm:block mt-0.5">Account</span>
          </Link>

          <Link
            href="/wishlist"
            className="flex flex-col items-center text-neutral-700 hover:text-neutral-950 transition"
          >
            <Heart className="w-5 h-5" />
            <span className="text-[10px] font-bold hidden sm:block mt-0.5">Saved</span>
          </Link>

          <Link
            href="/cart"
            className="flex flex-col items-center text-neutral-950 relative transition"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-amber-600 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </div>
            <span className="text-[10px] font-bold hidden sm:block mt-0.5">Bag</span>
          </Link>
        </div>
      </div>

      {/* Desktop Mega-Menu Navigation Bar */}
      <nav className="hidden lg:block border-t border-neutral-100 bg-white">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-center gap-8">
          {NAV_MENU.map((item) => (
            <div
              key={item.label}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className={`py-3.5 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1 border-b-2 transition ${
                  item.highlight
                    ? 'text-red-600 border-transparent hover:border-red-600'
                    : 'text-neutral-800 border-transparent hover:border-neutral-950 hover:text-neutral-950'
                }`}
              >
                {item.label}
                {item.columns.length > 0 && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
              </Link>

              {/* Mega-Menu Dropdown Panel */}
              {item.columns.length > 0 && activeDropdown === item.label && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-[620px] bg-white border border-neutral-200 shadow-xl rounded-b-xl p-6 grid grid-cols-3 gap-6 z-50">
                  {item.columns.map((col) => (
                    <div key={col.title}>
                      <h4 className="text-[11px] font-black uppercase tracking-wider text-neutral-950 pb-2 mb-2 border-b border-neutral-100">
                        {col.title}
                      </h4>
                      <ul className="space-y-2">
                        {col.links.map((sublink) => (
                          <li key={sublink.name}>
                            <Link
                              href={sublink.href}
                              onClick={() => setActiveDropdown(null)}
                              className="text-xs text-neutral-600 hover:text-neutral-950 hover:font-semibold transition block"
                            >
                              {sublink.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-200 px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search footwear..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 text-xs bg-neutral-100 rounded-lg outline-none"
            />
            <button type="submit" className="absolute right-3 top-2.5 text-neutral-600">
              <Search className="w-4 h-4" />
            </button>
          </form>

          <div className="divide-y divide-neutral-100">
            {NAV_MENU.map((item) => (
              <div key={item.label} className="py-3">
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-sm font-black uppercase ${
                    item.highlight ? 'text-red-600' : 'text-neutral-900'
                  }`}
                >
                  {item.label}
                </Link>
                {item.columns.length > 0 && (
                  <div className="mt-2 pl-3 space-y-1.5">
                    {item.columns.flatMap((c) => c.links).map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-xs text-neutral-600 py-0.5"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}