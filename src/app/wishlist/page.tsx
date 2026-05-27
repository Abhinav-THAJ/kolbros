'use client';

import React from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { Heart, ShoppingBag, Eye, Trash2, Compass } from 'lucide-react';

export default function WishlistPage() {
  const wishlist = useCartStore((state) => state.wishlist);
  const toggleWishlist = useCartStore((state) => state.toggleWishlist);
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif tracking-wide text-zinc-900 mb-12">Your Curated Wishlist</h1>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {wishlist.map((prod) => (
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
                      className="p-2.5 bg-red-50 hover:bg-red-600 hover:text-white text-red-600 rounded-full transition-all duration-300 shadow-md"
                      title="Remove from Wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-semibold">{prod.origin}</span>
                  <h3 className="text-lg font-serif text-zinc-900 mt-1 mb-2 tracking-wide group-hover:text-amber-600 transition-colors">
                    <Link href={`/product/${prod.slug}`}>{prod.name}</Link>
                  </h3>
                  <p className="text-zinc-500 text-xs line-clamp-2 leading-relaxed mb-4 font-light">
                    {prod.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-100 mt-auto">
                  <p className="text-zinc-900 font-semibold text-base">${prod.price}.00</p>
                  <button
                    onClick={() => addToCart(prod, 1)}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black text-[10px] font-semibold uppercase tracking-wider rounded transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-zinc-100 rounded-lg p-16 text-center max-w-2xl mx-auto shadow-sm">
            <Heart className="w-12 h-12 text-zinc-300 mx-auto mb-4 animate-bounce" />
            <h2 className="font-serif text-2xl mb-2">Your Wishlist is Empty</h2>
            <p className="text-zinc-500 text-sm mb-8">
              Keep a catalog of your favourite high-curcumin and gourmet Kerala whole spices.
            </p>
            <Link
              href="/shop"
              className="px-8 py-4 bg-zinc-950 hover:bg-black text-white font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300 inline-flex items-center gap-3"
            >
              <span>Explore Crop Shop</span>
              <Compass className="w-4 h-4 text-amber-500" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
