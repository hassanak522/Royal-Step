import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

export default function StorefrontFooter() {
  return (
    <footer className="bg-[#F5F2EB] text-stone-600 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4">
          <div>
            <span className="font-black text-2xl uppercase tracking-tighter text-stone-900 leading-none">
              Royal Step
            </span>
            <p className="text-[10px] uppercase tracking-[0.22em] text-amber-700 font-bold mt-1">
              Crafted Footwear • Karachi
            </p>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed max-w-sm">
            Precision-crafted full-grain leather shoes, heritage Peshawari chappals,
            and modern everyday comfort—designed in Pakistan, delivered nationwide.
          </p>
          <div className="space-y-1.5 pt-2 text-xs text-stone-700">
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-700" />
              Clifton • Tariq Road • Saddar • Gulshan-e-Iqbal
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-emerald-700" />
              +92 300 0000000 (WhatsApp Support)
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-sky-700" />
              support@royalstep.pk
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-stone-900">
            Collections
          </h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/category/men" className="hover:text-amber-700 transition">Men’s Footwear</Link></li>
            <li><Link href="/category/traditional" className="hover:text-amber-700 transition">Traditional Chappals</Link></li>
            <li><Link href="/category/women" className="hover:text-amber-700 transition">Women’s Edit</Link></li>
            <li><Link href="/category/kids" className="hover:text-amber-700 transition">Kids &amp; School</Link></li>
            <li><Link href="/category/sale" className="text-amber-700 font-semibold hover:underline">Value Deals</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-stone-900">
            Customer Care
          </h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/track" className="hover:text-amber-700 transition">Track Your Order</Link></li>
            <li><Link href="/exchange" className="hover:text-amber-700 transition">7-Day Size Exchange</Link></li>
            <li><Link href="/stores" className="hover:text-amber-700 transition">Karachi Showrooms</Link></li>
            <li><Link href="/wishlist" className="hover:text-amber-700 transition">Saved Wishlist</Link></li>
            <li><Link href="/cart" className="hover:text-amber-700 transition">Shopping Bag</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-4 space-y-3">
          <h4 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-stone-900">
            Early Access &amp; Drops
          </h4>
          <p className="text-xs text-stone-600 leading-relaxed">
            Get first access to limited-edition leather releases and festive offers.
          </p>
          <form className="flex gap-2 pt-1">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-2.5 rounded-full bg-white border border-stone-300 focus:border-amber-600 text-xs text-stone-900 placeholder:text-stone-400 outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-stone-900 text-white hover:bg-amber-700 text-xs font-extrabold uppercase tracking-wider transition flex items-center gap-1"
            >
              Join <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-stone-200 py-5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-stone-500">
          <p>© {new Date().getFullYear()} Royal Step Footwear. All rights reserved.</p>
          <p>Cash on Delivery • Open-Parcel Inspection • Nationwide Delivery</p>
        </div>
      </div>
    </footer>
  );
}
