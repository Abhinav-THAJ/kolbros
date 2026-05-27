'use client';

import React from 'react';
import { Compass, Sparkles, ShieldAlert, Star } from 'lucide-react';

export default function FAQPage() {
  const faqs = [
    {
      q: 'What is the curcumin percentage of Alleppey Finger Turmeric?',
      a: 'Our signature Alleppey Finger Turmeric contains a guaranteed curcumin value of 6% to 6.8% per laboratory batch tests. Standard supermarket varieties hold between 1.5% and 2.5%. The elevated value ensures exceptional flavor depth and excellent anti-inflammatory properties.'
    },
    {
      q: 'How does direct trade help Kerala farmers?',
      a: 'We eliminate multi-level middlemen. By trading directly, we pay our growers 30% to 45% above local market rates. This provides farming families with financial sustainability to continue slow, traditional, and purely organic farming practices.'
    },
    {
      q: 'How are the whole spices cured and dried?',
      a: 'Our Wayanad green cardamoms are harvested at peak maturity (8mm+ giant pods) and cured within 24 hours inside closed indirect-heat air dryers. We never use wood smoke, ensuring zero ash contamination, nor any artificial green colorants.'
    },
    {
      q: 'Do you ship vacuum-sealed globally?',
      a: 'Yes, absolutely. To safeguard volatile essential oils, every order is packed inside double-walled oxygen-barrier kraft paper bags or dark amber glass jars, then secondary vacuum-sealed before global air dispatch.'
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-600 font-sans font-semibold">The Knowledge base</span>
          <h1 className="text-4xl md:text-6xl font-serif tracking-wide mt-2">Frequently Asked Questions</h1>
          <p className="text-zinc-500 text-sm max-w-xl mx-auto mt-4 font-light leading-relaxed">
            Understanding organic certifications, essential oil indexes, and direct-trade allocations.
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white border border-zinc-100 rounded-lg p-6 shadow-sm">
              <h3 className="font-serif text-lg text-zinc-900 mb-2 font-semibold flex items-center gap-3">
                <Compass className="w-5 h-5 text-amber-500 flex-shrink-0" /> {faq.q}
              </h3>
              <p className="text-zinc-600 text-sm leading-relaxed font-light pl-8">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
