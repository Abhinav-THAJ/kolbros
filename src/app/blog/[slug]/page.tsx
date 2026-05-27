'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { mockBlogs } from '@/services/mockData';
import { BlogPost } from '@/types';
import { ArrowLeft, Sparkles, User, CalendarDays } from 'lucide-react';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (slug) {
      const found = mockBlogs.find((b) => b.slug === slug);
      if (found) {
        setPost(found);
      }
    }
  }, [slug]);

  if (!post) {
    return (
      <div className="pt-40 pb-24 text-center bg-[#faf7f2] min-h-screen flex flex-col items-center justify-center">
        <Sparkles className="w-12 h-12 text-amber-500 animate-spin mb-4" />
        <h2 className="text-2xl font-serif">Unrolling the spice parchment...</h2>
        <Link href="/blog" className="text-amber-600 uppercase text-xs font-bold tracking-widest hover:underline mt-4">
          Back to Journal
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-3xl mx-auto px-6 mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-semibold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Journal
        </button>
      </div>

      <article className="max-w-3xl mx-auto px-6 bg-white border border-zinc-100 rounded-lg overflow-hidden shadow-sm">
        <div className="relative h-[380px] w-full">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-xs uppercase tracking-widest bg-amber-500 text-black font-bold px-3 py-1 rounded">
              Spice Chronicles
            </span>
            <h1 className="text-2xl md:text-4xl font-serif tracking-wide mt-2">{post.title}</h1>
          </div>
        </div>

        <div className="p-8 md:p-12 space-y-6">
          <div className="flex flex-wrap gap-4 items-center justify-between text-xs text-zinc-500 pb-4 border-b border-zinc-100">
            <span className="flex items-center gap-1.5 font-semibold">
              <User className="w-4 h-4 text-amber-500" /> By {post.author}
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <CalendarDays className="w-4 h-4 text-amber-500" /> Published {post.date}
            </span>
            <span className="bg-amber-50 text-amber-800 font-bold px-2.5 py-1 rounded uppercase tracking-widest text-[9px]">
              {post.readTime}
            </span>
          </div>

          <div className="text-zinc-700 text-sm md:text-base leading-relaxed font-light space-y-4">
            <p className="font-semibold text-zinc-950 text-lg leading-relaxed mb-6 italic">
              "{post.excerpt}"
            </p>
            {post.content.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
