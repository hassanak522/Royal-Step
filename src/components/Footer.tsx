import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

export default function StorefrontFooter() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-4">
          <div>
            <span className="font-black text-2xl uppercase tracking-tighter text-white leading-none">
              Royal Step
            </span>
            <p className="text-[10px] uppercase tracking-[0.22em] text-amber-300 font-bold mt-1">
              Crafted Footwear • Karachi
            </p>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
            Precision-crafted full-grain leather shoes, heritage Peshawari chappals,
            and modern everyday comfort—designed in Pakistan, delivered nationwide.
          </p>
          <div className="space-y-1.5 pt-2 text-xs text-neutral-300">
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-300" />
              Clifton • Tariq Road • Saddar • Gulshan-e-Iqbal
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-amber-300" />
              +92 300 0000000 (WhatsApp Support)
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-amber-300" />
              support@royalstep.pk
            </p>
          </div>
        </div>

        {/* Shop Column */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
            Collections
          </h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/category/men" className="hover:text-white transition">Men’s Footwear</Link></li>
            <li><Link href="/category/traditional" className="hover:text-white transition">Traditional Chappals</Link></li>
            <li><Link href="/category/women" className="hover:text-white transition">Women’s Edit</Link></li>
            <li><Link href="/category/kids" className="hover:text-white transition">Kids &amp; School</Link></li>
            <li><Link href="/category/sale" className="text-amber-300 hover:underline">Value Deals</Link></li>
          </ul>
        </div>

        {/* Support Column */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
            Customer Care
          </h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/track" className="hover:text-white transition">Track Your Order</Link></li>
            <li><Link href="/exchange" className="hover:text-white transition">7-Day Size Exchange</Link></li>
            <li><Link href="/stores" className="hover:text-white transition">Karachi Showrooms</Link></li>
            <li><Link href="/wishlist" className="hover:text-white transition">Saved Wishlist</Link></li>
            <li><Link href="/cart" className="hover:text-white transition">Shopping Bag</Link></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="lg:col-span-4 space-y-3">
          <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
            Early Access &amp; Drops
          </h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Get first access to limited-edition leather releases and festive offers.
          </p>
          <form className="flex gap-2 pt-1">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 focus:border-amber-300 text-xs text-white placeholder:text-neutral-500 outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-white text-neutral-950 hover:bg-amber-300 text-xs font-extrabold uppercase tracking-wider transition flex items-center gap-1"
            >
              Join <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-neutral-900 py-5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-neutral-500">
          <p>© {new Date().getFullYear()} Royal Step Footwear. All rights reserved.</p>
          <p>Cash on Delivery • Open-Parcel Inspection • Nationwide Delivery</p>
        </div>
      </div>
    </footer>
  );
}
