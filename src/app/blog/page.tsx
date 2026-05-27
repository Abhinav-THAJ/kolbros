'use client';

import React from 'react';
import Link from 'next/link';
import { mockBlogs } from '@/services/mockData';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';

export default function BlogPage() {
  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <span className="text-xs uppercase tracking-[0.25em] text-amber-600 font-sans font-semibold">The Spice chronicles</span>
        <h1 className="text-4xl md:text-6xl font-serif tracking-wide mt-2">Gourmet Spice Journal</h1>
        <p className="text-zinc-500 text-sm max-w-xl mx-auto mt-4 font-light leading-relaxed">
          Deep dives into essential oil parameters, traditional harvest cycles, and historical Kerala spices.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {mockBlogs.map((blog) => (
          <div key={blog.id} className="bg-white border border-zinc-100 rounded-lg overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300">
            <div className="h-[240px] w-full relative">
              <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/10" />
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-amber-600 font-bold uppercase tracking-widest block">
                  {blog.date} • {blog.readTime}
                </span>
                <h3 className="font-serif text-xl text-zinc-950 mt-2 hover:text-amber-600 transition-colors">
                  <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                </h3>
                <p className="text-zinc-500 text-xs mt-2 leading-relaxed font-light line-clamp-3">
                  {blog.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-[10px] text-zinc-400 font-semibold uppercase">By {blog.author}</span>
                <Link
                  href={`/blog/${blog.slug}`}
                  className="text-xs uppercase tracking-widest font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1.5"
                >
                  <span>Read Post</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
