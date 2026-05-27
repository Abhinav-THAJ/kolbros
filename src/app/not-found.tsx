'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="pt-40 pb-24 text-center bg-[#faf7f2] min-h-screen flex flex-col items-center justify-center">
      <div className="p-4 bg-amber-100 text-amber-800 rounded-full mb-6">
        <Compass className="w-16 h-16 animate-spin-slow" />
      </div>
      <h1 className="text-4xl md:text-6xl font-serif text-zinc-950 mb-2">404 — Harvest Lost</h1>
      <p className="text-zinc-500 text-sm max-w-md mx-auto mb-8 font-light">
        The spice route path you are searching has shifted. We could not find this specific crop yield documentation.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-black font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300 shadow-md"
        >
          Return to Sourcing Base
        </Link>
        <Link
          href="/shop"
          className="px-8 py-3.5 border border-zinc-200 hover:border-zinc-800 text-zinc-700 font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300"
        >
          Browse Spices
        </Link>
      </div>
    </div>
  );
}
