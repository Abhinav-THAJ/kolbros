'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Sparkles, Star, MapPin, HeartHandshake, Eye } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="relative rounded-lg overflow-hidden h-[400px] flex items-center justify-center text-center">
          <div
            className="absolute inset-0 bg-cover bg-center brightness-[0.4]"
            style={{ backgroundImage: "url('/generated/kerala_plantation.png')" }}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 text-white px-6">
            <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-sans font-semibold">Our Heritage Saga</span>
            <h1 className="text-4xl md:text-7xl font-serif tracking-wide mt-2">The Wayanad & Idukki Legacy</h1>
            <p className="text-zinc-300 text-sm max-w-xl mx-auto mt-4 font-light leading-relaxed">
              Discover how generational Kerala families cultivate world-class organic cardamoms, pepper, and gold curcumin turmeric.
            </p>
          </div>
        </div>
      </div>

      {/* Origin Details */}
      <div className="max-w-5xl mx-auto px-6 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-600 font-bold">Unparalleled Sourcing</span>
            <h2 className="text-3xl md:text-4xl font-serif text-zinc-900 mt-2 mb-4">Direct-Trade Organic Pacts</h2>
            <div className="w-12 h-0.5 bg-amber-500 mb-6" />
            <p className="text-zinc-600 text-sm leading-relaxed mb-4 font-light">
              KOLBROS was born from a singular passion: to deliver pristine export-grade Indian spices that capture the true geological essence of Kerala's optimal microclimates.
            </p>
            <p className="text-zinc-500 text-xs leading-relaxed font-light">
              By working completely directly with certified organic growers, we guarantee fair high-premium payouts. This enables our farmer partners to preserve age-old, low-temperature drying and traditional weeding strategies that completely omit modern pesticide usage.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden border border-zinc-200 aspect-video shadow-md">
            <img src="/generated/kerala_plantation.png" alt="Kerala organic farming plantation" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
          <div className="md:order-2">
            <span className="text-xs uppercase tracking-widest text-amber-600 font-bold">Bioactive Preservations</span>
            <h2 className="text-3xl md:text-4xl font-serif text-zinc-900 mt-2 mb-4">Stone-Ground, Cold Processing</h2>
            <div className="w-12 h-0.5 bg-amber-500 mb-6" />
            <p className="text-zinc-600 text-sm leading-relaxed mb-4 font-light">
              Traditional hammer mills generate heat that destroys the precious delicate essential oils responsible for spice fragrance and medicinal effects.
            </p>
            <p className="text-zinc-500 text-xs leading-relaxed font-light">
              At KOLBROS, our finger turmeric and black peppercorns are stone-ground slowly in small batches using water-cooled chambers. This ensures essential oil volumes are kept at double the industrial standard, resulting in potent flavour profiles that define premium gourmet cooking.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden border border-zinc-200 aspect-video shadow-md md:order-1">
            <img src="/generated/hero_spices.png" alt="Cardamom pepper spice explosions" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
