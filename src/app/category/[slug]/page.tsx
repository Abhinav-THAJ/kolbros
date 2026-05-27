'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { mockProducts, mockCategories } from '@/services/mockData';
import { Category, Product } from '@/types';
import { ArrowLeft, Star, ShoppingBag, Eye, Heart, Compass, Sparkles } from 'lucide-react';

export default function CategoryDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useCartStore((state) => state.toggleWishlist);
  const isInWishlist = useCartStore((state) => state.isInWishlist);

  useEffect(() => {
    if (slug) {
      const cat = mockCategories.find((c) => c.slug === slug);
      if (cat) {
        setCategory(cat);
        const filtered = mockProducts.filter((p) =>
          p.categories.some((c) => c.slug === slug)
        );
        setProducts(filtered);
      }
    }
  }, [slug]);

  if (!category) {
    return (
      <div className="pt-40 pb-24 text-center bg-[#faf7f2] min-h-screen flex flex-col items-center justify-center">
        <Sparkles className="w-12 h-12 text-amber-500 animate-spin mb-4" />
        <h2 className="text-2xl font-serif">Sifting category fields...</h2>
        <Link href="/shop" className="text-amber-600 uppercase text-xs font-bold tracking-widest hover:underline mt-4">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 mb-8 flex justify-between items-center">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-semibold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest bg-white border border-zinc-100 rounded-full px-4 py-1.5 shadow-sm">
          {products.length} Products Available
        </span>
      </div>

      {/* Category banner */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="relative rounded-lg overflow-hidden h-[260px] flex items-center justify-center text-center">
          <div
            className="absolute inset-0 bg-cover bg-center brightness-[0.4]"
            style={{ backgroundImage: `url(${category.image.src})` }}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 text-white px-6">
            <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-sans font-semibold">Specialized Curation</span>
            <h1 className="text-4xl md:text-5xl font-serif tracking-wide mt-2">{category.name}</h1>
            <p className="text-zinc-300 text-sm max-w-xl mx-auto mt-3 font-light leading-relaxed">
              {category.description}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((prod) => {
              const isFav = isInWishlist(prod.id);
              return (
                <div key={prod.id} className="group relative bg-white border border-zinc-100 rounded-lg p-5 flex flex-col justify-between hover:shadow-xl hover:border-amber-500/20 transition-all duration-300">
                  <div className="relative aspect-square w-full bg-[#faf7f2] rounded-md mb-4 overflow-hidden flex items-center justify-center">
                    <img
                      src={prod.images[0].src}
                      alt={prod.images[0].alt}
                      className="max-h-full max-w-full object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Actions overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <Link
                        href={`/product/${prod.slug}`}
                        className="p-2.5 bg-white hover:bg-amber-500 hover:text-black text-zinc-900 rounded-full transition-all duration-300 shadow-md"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => addToCart(prod, 1)}
                        className="p-2.5 bg-white hover:bg-amber-500 hover:text-black text-zinc-900 rounded-full transition-all duration-300 shadow-md"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleWishlist(prod)}
                        className={`p-2.5 bg-white rounded-full transition-all duration-300 shadow-md ${
                          isFav ? 'bg-amber-500 text-black' : 'hover:bg-amber-500 hover:text-black text-zinc-900'
                        }`}
                      >
                        <Heart className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-semibold">{prod.origin}</span>
                    <h3 className="text-lg font-serif text-zinc-900 mt-1 mb-2 tracking-wide group-hover:text-amber-600 transition-colors">
                      <Link href={`/product/${prod.slug}`}>{prod.name}</Link>
                    </h3>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <p className="text-zinc-500 text-xs line-clamp-2 leading-relaxed mb-4 font-light">
                      {prod.shortDescription}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-100 mt-auto">
                    <p className="text-zinc-900 font-semibold text-base">${prod.price}.00</p>
                    <button
                      onClick={() => addToCart(prod, 1)}
                      className="px-4 py-2 border border-amber-600 hover:bg-amber-600 hover:text-black text-amber-600 text-[10px] font-semibold uppercase tracking-wider rounded transition-all duration-300"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-zinc-100 rounded-lg p-16 text-center max-w-2xl mx-auto shadow-sm">
            <Compass className="w-12 h-12 text-zinc-300 mx-auto mb-4 animate-bounce" />
            <h2 className="font-serif text-2xl mb-2">Empty Category Segment</h2>
            <p className="text-zinc-500 text-sm mb-8">No specific items match this curation currently.</p>
            <Link
              href="/shop"
              className="px-8 py-4 bg-zinc-950 hover:bg-black text-white font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300"
            >
              Back to Crop Shop
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
