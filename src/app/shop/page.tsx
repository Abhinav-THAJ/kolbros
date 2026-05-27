'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { mockProducts, mockCategories } from '@/services/mockData';
import { Star, ShoppingBag, Eye, Heart, Compass, SlidersHorizontal, Grid, List } from 'lucide-react';

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [searchVal, setSearchVal] = useState<string>('');

  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useCartStore((state) => state.toggleWishlist);
  const isInWishlist = useCartStore((state) => state.isInWishlist);

  // Filter products
  const filteredProducts = mockProducts.filter((prod) => {
    const matchesCategory =
      selectedCategory === 'all' || prod.categories.some((cat) => cat.slug === selectedCategory);
    const matchesSearch =
      prod.name.toLowerCase().includes(searchVal.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchVal.toLowerCase()) ||
      prod.origin.toLowerCase().includes(searchVal.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0; // featured / default
  });

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      {/* Banner */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="relative rounded-lg overflow-hidden h-[300px] flex items-center justify-center text-center">
          <div
            className="absolute inset-0 bg-cover bg-center brightness-50"
            style={{ backgroundImage: "url('/generated/hero_spices.png')" }}
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative z-10 text-white px-6">
            <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-sans font-semibold">The Complete Harvest</span>
            <h1 className="text-4xl md:text-6xl font-serif tracking-wide mt-2">Premium Spices & Blends</h1>
            <p className="text-zinc-300 text-sm max-w-xl mx-auto mt-4 font-light leading-relaxed">
              100% genuine Kerala-origin products packed with medicinal properties, curated essential oils, and absolute purity.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Filters */}
        <div className="flex flex-col space-y-8 bg-white border border-zinc-100 rounded-lg p-6 h-fit shadow-sm">
          <div>
            <h3 className="font-serif text-lg tracking-wider text-zinc-900 mb-4 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-amber-500" /> Filter Spices
            </h3>
            <div className="relative">
              <input
                type="text"
                placeholder="Search Spices..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2 text-sm text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <h4 className="font-serif text-sm tracking-widest text-zinc-800 uppercase mb-3 pb-2 border-b border-zinc-100">Categories</h4>
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`text-left text-sm py-1.5 transition-colors ${
                  selectedCategory === 'all'
                    ? 'text-amber-600 font-semibold'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                All Spices ({mockProducts.length})
              </button>
              {mockCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`text-left text-sm py-1.5 transition-colors ${
                    selectedCategory === cat.slug
                      ? 'text-amber-600 font-semibold'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-sm tracking-widest text-zinc-800 uppercase mb-3 pb-2 border-b border-zinc-100">Sort By</h4>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 rounded px-3 py-2 text-sm text-zinc-700 outline-none focus:border-amber-500"
            >
              <option value="featured">Featured Spices</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          <div className="flex justify-between items-center mb-8 bg-white border border-zinc-100 p-4 rounded-lg shadow-sm">
            <p className="text-zinc-500 text-sm">
              Showing <span className="font-semibold text-zinc-800">{sortedProducts.length}</span> premium products
            </p>
            <div className="flex gap-2">
              <button className="p-1.5 bg-zinc-100 text-zinc-700 rounded hover:bg-zinc-200" title="Grid View">
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </div>

          {sortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {sortedProducts.map((prod) => {
                const isFav = isInWishlist(prod.id);
                return (
                  <div key={prod.id} className="group relative bg-white border border-zinc-100 rounded-lg p-5 flex flex-col justify-between hover:shadow-xl hover:border-amber-500/20 transition-all duration-300">
                    <div className="relative aspect-square w-full bg-[#faf7f2] rounded-md mb-4 overflow-hidden flex items-center justify-center">
                      <img
                        src={prod.images[0].src}
                        alt={prod.images[0].alt}
                        className="max-h-full max-w-full object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Quick actions overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                        <Link
                          href={`/product/${prod.slug}`}
                          className="p-2.5 bg-white hover:bg-amber-500 hover:text-black text-zinc-900 rounded-full transition-all duration-300 shadow-md"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => addToCart(prod, 1)}
                          className="p-2.5 bg-white hover:bg-amber-500 hover:text-black text-zinc-900 rounded-full transition-all duration-300 shadow-md"
                          title="Add to Cart"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => toggleWishlist(prod)}
                          className={`p-2.5 bg-white rounded-full transition-all duration-300 shadow-md ${
                            isFav ? 'bg-amber-500 text-black' : 'hover:bg-amber-500 hover:text-black text-zinc-900'
                          }`}
                          title="Add to Wishlist"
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
                      <div>
                        <span className="text-zinc-400 line-through text-[11px]">${prod.regularPrice}.00</span>
                        <p className="text-zinc-900 font-semibold text-base">${prod.price}.00</p>
                      </div>
                      <button
                        onClick={() => addToCart(prod, 1)}
                        className="px-3 py-1.5 border border-amber-600 hover:bg-amber-600 hover:text-black text-amber-600 text-[10px] font-semibold uppercase tracking-wider rounded transition-all duration-300"
                      >
                        Quick Add
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-zinc-100 rounded-lg p-16 text-center">
              <Compass className="w-12 h-12 text-zinc-300 mx-auto mb-4 animate-bounce" />
              <h3 className="text-xl font-serif mb-2">No Premium Spices Match Your Filter</h3>
              <p className="text-zinc-500 text-sm mb-6">Try clearing your search or choosing another organic category.</p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchVal('');
                  setSortBy('featured');
                }}
                className="px-6 py-2.5 bg-amber-500 text-black text-xs font-semibold uppercase tracking-widest rounded hover:bg-amber-600 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
