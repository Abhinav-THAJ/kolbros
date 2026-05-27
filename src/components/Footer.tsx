'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ShieldCheck, Truck, Sparkles, Star } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#0b0b0a] text-white border-t border-white/5 pt-20 pb-12 mt-auto">
      {/* Brand values / Trust items */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 pb-16 border-b border-white/5">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-500/10 rounded-full text-amber-500">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-serif text-lg tracking-wider">Premium Export Quality</h4>
            <p className="text-zinc-400 text-sm mt-1">Grade-A spices sourced directly from Kerala’s heritage growers, hand-selected and stone-ground.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-500/10 rounded-full text-amber-500">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-serif text-lg tracking-wider">100% Organic & Certified</h4>
            <p className="text-zinc-400 text-sm mt-1">Chemical-free, zero fillers, non-GMO, and certified authentic Kerala cultivars rich in curcumin.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-500/10 rounded-full text-amber-500">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-serif text-lg tracking-wider">Global Secured Shipping</h4>
            <p className="text-zinc-400 text-sm mt-1">Vacuum-packed and double-sealed container delivery straight to your kitchen door worldwide.</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-16 py-16">
        {/* About brand */}
        <div className="flex flex-col space-y-6">
          <Link href="/" className="group flex flex-col w-fit">
            <span className="text-2xl font-serif font-semibold tracking-[0.2em] text-white group-hover:text-amber-500 transition-colors">
              KOLBROS
            </span>
            <span className="text-[9px] font-sans tracking-[0.4em] text-amber-500/80 -mt-1 uppercase">
              Kerala Premium Spices
            </span>
          </Link>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Crafting unparalleled culinary journeys with genuine Kerala-origin, hand-harvested spices. A modern legacy representing authenticity, purity, and organic heritage.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#" className="p-2 bg-zinc-900 rounded-full text-zinc-400 hover:text-amber-500 hover:bg-zinc-800 transition-all duration-300" aria-label="Instagram">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href="#" className="p-2 bg-zinc-900 rounded-full text-zinc-400 hover:text-amber-500 hover:bg-zinc-800 transition-all duration-300" aria-label="Facebook">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-serif text-lg tracking-wider text-amber-500 mb-6">Explore</h4>
          <ul className="space-y-3 text-sm text-zinc-400">
            <li>
              <Link href="/shop" className="hover:text-white transition-colors">Shop Spices</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">Our Plantation Story</Link>
            </li>
            <li>
              <Link href="/recipes" className="hover:text-white transition-colors">Curated Recipes</Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white transition-colors">Spice Chronicles Blog</Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link>
            </li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h4 className="font-serif text-lg tracking-wider text-amber-500 mb-6">Customer Care</h4>
          <ul className="space-y-3 text-sm text-zinc-400">
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">Contact Support</Link>
            </li>
            <li>
              <Link href="/shipping" className="hover:text-white transition-colors">Shipping & Returns Policy</Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
            </li>
            <li>
              <Link href="/order-tracking" className="hover:text-white transition-colors">Track Order</Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-amber-500">Subscribe</h4>
          <p className="text-zinc-400 text-sm">
            Receive exclusive culinary articles, holiday recipe pairings, and notifications of limited crop yields.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col space-y-3">
            <div className="relative">
              <input
                type="email"
                required
                placeholder="YOUR EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-900 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 p-1.5 bg-amber-500 text-black rounded hover:bg-amber-600 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>
            {subscribed && (
              <p className="text-emerald-400 text-xs flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-current" /> You are now subscribed to the spice scroll.
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
        <span>© {new Date().getFullYear()} KOLBROS Global Premium Brands. All rights reserved.</span>
        <span className="flex items-center gap-1 font-serif text-zinc-400 tracking-wider">
          Sourced & Cultivated in Kerala, India
        </span>
      </div>
    </footer>
  );
}
