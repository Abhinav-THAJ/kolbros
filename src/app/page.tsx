'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Star, ShoppingBag, Eye, Heart, Compass, ChefHat } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { mockProducts, mockCategories, mockRecipes } from '@/services/mockData';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useCartStore((state) => state.toggleWishlist);
  const isInWishlist = useCartStore((state) => state.isInWishlist);

  useEffect(() => {
    if (heroRef.current) {
      gsap.to(heroRef.current.querySelector('.hero-bg'), {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
    if (storyRef.current) {
      gsap.fromTo(
        storyRef.current.querySelector('.story-img'),
        { scale: 1.1, y: 30 },
        {
          scale: 1,
          y: 0,
          scrollTrigger: {
            trigger: storyRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <div className="overflow-hidden">

      {/* ─── 1. HERO ─── */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[560px] w-full flex items-center justify-center overflow-hidden bg-[#0c0a08]"
      >
        <div
          className="hero-bg absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: "url('/generated/hero_spices.png')", opacity: 0.65 }}
        />
        {/* Dark scrim for text legibility */}
        <div className="absolute inset-0 bg-black/50" />
        {/* Top vignette */}
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/80 to-transparent" />
        {/* Bottom vignette */}
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-b from-transparent to-black/80" />

        {/* Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="spice-particle w-2 h-2 left-[20%] top-[80%]" style={{ animationDelay: '0s', animationDuration: '7s' }} />
          <div className="spice-particle w-1.5 h-1.5 left-[50%] top-[90%]" style={{ animationDelay: '1.5s', animationDuration: '5s' }} />
          <div className="spice-particle w-3 h-3 left-[75%] top-[70%]" style={{ animationDelay: '3s', animationDuration: '8s' }} />
        </div>

        {/* Hero content */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 text-center text-white flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex items-center gap-2 mb-4 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-full text-amber-400 text-[10px] sm:text-xs tracking-[0.2em] uppercase font-sans font-medium"
          >
            <Compass className="w-3.5 h-3.5 shrink-0" />
            Kerala origin · Luxury Culinary Grade
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-[2.6rem] leading-[1.05] sm:text-6xl md:text-7xl font-serif tracking-wider mb-4 sm:mb-6"
          >
            KOLBROS
            <br />
            <span className="text-amber-400 italic text-[2rem] sm:text-5xl md:text-6xl">
              The Essence of Spices
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="text-zinc-300 text-sm sm:text-base md:text-lg font-sans tracking-wide max-w-xl mb-8 sm:mb-10 leading-relaxed font-light px-2"
          >
            Premium export-grade spices grown in optimal Kerala microclimates, hand-selected
            and stone-ground to preserve deep aroma and essential oils.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col xs:flex-row gap-3 sm:gap-4 w-full xs:w-auto"
          >
            <Link
              href="/shop"
              className="w-full xs:w-auto px-7 py-3.5 sm:py-4 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-black font-sans font-bold tracking-widest text-[11px] sm:text-xs uppercase rounded-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-amber-500/30"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="w-full xs:w-auto px-7 py-3.5 sm:py-4 border border-white/25 hover:border-amber-500/50 hover:bg-white/5 text-white font-sans font-semibold tracking-widest text-[11px] sm:text-xs uppercase rounded-lg transition-all duration-300 text-center"
            >
              Our Heritage
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── 2. FEATURED COLLECTIONS ─── */}
      <section className="py-14 sm:py-20 md:py-24 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-amber-600 font-sans font-semibold">
              Artisanal Sourcing
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif tracking-wide text-zinc-900 mt-2 leading-tight">
              Curated Spice Categories
            </h2>
            <div className="w-12 h-0.5 bg-amber-500 mx-auto mt-4" />
          </div>

          {/* 1 col → 2 col → 4 col */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {mockCategories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative h-[320px] sm:h-[380px] lg:h-[420px] rounded-xl overflow-hidden shadow-md flex flex-col justify-end p-5 sm:p-8"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url(${cat.image.src})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                <div className="relative z-10 text-white">
                  <span className="text-[9px] sm:text-[10px] text-amber-400 font-bold uppercase tracking-[0.2em]">
                    {cat.count} Variants Available
                  </span>
                  <h3 className="text-lg sm:text-2xl font-serif tracking-wide mt-1.5 mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-zinc-400 text-[11px] sm:text-xs line-clamp-2 mb-3 leading-relaxed font-light">
                    {cat.description}
                  </p>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-[11px] sm:text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2 group/btn"
                  >
                    Browse Category
                    <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. BEST SELLERS ─── */}
      <section className="py-14 sm:py-20 md:py-24 bg-white border-y border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-16 gap-4">
            <div>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-amber-600 font-sans font-semibold">
                Exquisite Quality
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif tracking-wide text-zinc-900 mt-2 leading-tight">
                KOLBROS Best Sellers
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-sans font-semibold tracking-widest uppercase text-amber-600 hover:text-amber-700 flex items-center gap-2 shrink-0"
            >
              View All Spices
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 1 col → 3 col */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {mockProducts.slice(0, 3).map((prod) => {
              const isFav = isInWishlist(prod.id);
              return (
                <div
                  key={prod.id}
                  className="group relative bg-[#faf7f2] border border-zinc-100 rounded-xl p-4 sm:p-6 flex flex-col justify-between hover:shadow-xl hover:border-amber-500/20 transition-all duration-300"
                >
                  {/* Image box */}
                  <div className="relative aspect-square w-full bg-white rounded-lg mb-4 sm:mb-6 overflow-hidden flex items-center justify-center">
                    <img
                      src={prod.images[0].src}
                      alt={prod.images[0].alt}
                      className="max-h-full max-w-full object-contain p-4 sm:p-6 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-amber-500 text-black text-[8px] sm:text-[9px] font-bold tracking-widest px-2 py-0.5 rounded uppercase">
                      Premium
                    </div>

                    {/* Quick actions — visible on hover/touch */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <Link
                        href={`/product/${prod.slug}`}
                        className="p-2.5 sm:p-3 bg-white hover:bg-amber-500 hover:text-black text-zinc-900 rounded-full transition-all duration-300 shadow-md"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                      </Link>
                      <button
                        onClick={() => addToCart(prod, 1)}
                        className="p-2.5 sm:p-3 bg-white hover:bg-amber-500 hover:text-black text-zinc-900 rounded-full transition-all duration-300 shadow-md"
                        title="Add to Cart"
                      >
                        <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                      <button
                        onClick={() => toggleWishlist(prod)}
                        className={`p-2.5 sm:p-3 bg-white rounded-full transition-all duration-300 shadow-md ${
                          isFav ? 'bg-amber-500 text-black' : 'hover:bg-amber-500 hover:text-black text-zinc-900'
                        }`}
                        title="Wishlist"
                      >
                        <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-zinc-400 font-sans">
                      {prod.origin}
                    </span>
                    <h3 className="text-lg sm:text-xl font-serif text-zinc-900 mt-1 mb-1.5 tracking-wide group-hover:text-amber-600 transition-colors leading-snug">
                      <Link href={`/product/${prod.slug}`}>{prod.name}</Link>
                    </h3>
                    <div className="flex items-center gap-0.5 mb-2.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
                      ))}
                      <span className="text-[11px] text-zinc-500 ml-1.5">(4.9/5)</span>
                    </div>
                    <p className="text-zinc-500 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4 font-light">
                      {prod.shortDescription}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-zinc-200/60 mt-auto">
                    <div>
                      <span className="text-zinc-400 line-through text-[11px]">${prod.regularPrice}.00</span>
                      <p className="text-zinc-900 font-semibold text-base sm:text-lg leading-none mt-0.5">
                        ${prod.price}.00
                      </p>
                    </div>
                    <button
                      onClick={() => addToCart(prod, 1)}
                      className="px-3 sm:px-4 py-2 border border-amber-600 hover:bg-amber-600 hover:text-black active:bg-amber-700 text-amber-600 text-[10px] sm:text-xs font-semibold uppercase tracking-wider rounded-lg transition-all duration-300"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 4. OUR STORY ─── */}
      <section ref={storyRef} className="relative py-16 sm:py-24 md:py-32 bg-black text-white overflow-hidden">
        <div
          className="story-img absolute inset-0 bg-cover bg-center opacity-30 scale-105"
          style={{ backgroundImage: "url('/generated/kerala_plantation.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <div className="flex flex-col space-y-5 sm:space-y-6">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-amber-500 font-sans font-semibold">
              The Heritage Saga
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif tracking-wide leading-tight">
              Sourced Directly From{' '}
              <span className="text-amber-500 italic">Kerala's Sacred Lands</span>
            </h2>
            <div className="w-12 h-0.5 bg-amber-500" />
            <p className="text-zinc-300 text-sm sm:text-base md:text-lg leading-relaxed font-light">
              KOLBROS specializes in world-class authentic spices grown in the deep mountainous
              high-altitude terrains of Wayanad and the alluvial rain-fed river valleys of Alleppey.
            </p>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-light">
              We work hand-in-hand with multi-generational spice cultivators using pure organic
              farming guidelines. By paying premium direct-trade prices, we preserve traditional
              farming legacies and ensure that every gram of our golden turmeric and giant
              cardamom possesses unparalleled purity and therapeutic benefits.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-black font-sans font-bold tracking-widest text-[11px] sm:text-xs uppercase rounded-lg transition-all duration-300 shadow-lg shadow-amber-500/25"
              >
                Read Full Chronicle
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl aspect-video lg:aspect-auto lg:h-[400px]">
            <img
              src="/generated/kerala_plantation.png"
              alt="Mist-shrouded spice valleys of Wayanad Kerala"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-amber-500/10 mix-blend-overlay" />
          </div>
        </div>
      </section>

      {/* ─── 5. GOURMET RECIPES ─── */}
      <section className="py-14 sm:py-20 md:py-24 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-amber-600 font-sans font-semibold">
              Culinary Experience
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif tracking-wide text-zinc-900 mt-2 leading-tight">
              Signature Spice Pairings
            </h2>
            <div className="w-12 h-0.5 bg-amber-500 mx-auto mt-4" />
          </div>

          {mockRecipes.slice(0, 1).map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white border border-zinc-100 rounded-2xl overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-2 items-center"
            >
              {/* Image — shorter on mobile */}
              <div className="h-56 sm:h-72 lg:h-[480px] w-full relative">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>

              <div className="p-6 sm:p-8 md:p-12 flex flex-col space-y-4 sm:space-y-6">
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[11px] sm:text-xs font-sans text-amber-600 font-semibold tracking-wider">
                  <span className="bg-amber-500/10 px-3 py-1 rounded-full uppercase">
                    {recipe.difficulty}
                  </span>
                  <span>Prep: {recipe.prepTime} · Cook: {recipe.cookTime}</span>
                </div>

                <h3 className="text-xl sm:text-2xl md:text-3xl font-serif tracking-wide text-zinc-900 leading-snug">
                  {recipe.name}
                </h3>
                <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed font-light">
                  {recipe.description}
                </p>

                <div className="border-t border-zinc-100 pt-4 sm:pt-6">
                  <h4 className="font-serif text-xs sm:text-sm tracking-wider text-zinc-800 mb-2">
                    Featured Organic Spices
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {recipe.featuredSpices.map((spice, i) => (
                      <span key={i} className="text-[11px] sm:text-xs bg-zinc-100 text-zinc-700 px-2.5 py-1 rounded-full">
                        {spice}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/recipe/${recipe.slug}`}
                    className="inline-flex items-center gap-3 px-5 sm:px-6 py-3 bg-zinc-900 hover:bg-black active:bg-zinc-800 text-white font-sans font-semibold tracking-widest text-[11px] sm:text-xs uppercase rounded-lg transition-all duration-300"
                  >
                    View Recipe Cook-Book
                    <ChefHat className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 6. TESTIMONIALS ─── */}
      <section className="py-14 sm:py-20 md:py-24 bg-white border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto mb-10 sm:mb-16">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-amber-600 font-sans font-semibold">
              Endorsements
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif tracking-wide text-zinc-900 mt-2 leading-tight">
              Lauded by Culinary Leaders
            </h2>
            <div className="w-12 h-0.5 bg-amber-500 mx-auto mt-4" />
          </div>

          {/* 1 col → 3 col */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {[
              {
                quote: '"The Tellicherry Black Pepper from KOLBROS is a culinary revelation. The essential oils are incredibly well preserved, yielding a complex, slow-burning heat that elevates traditional Indian curries to pure fine-dining masterpieces."',
                name: 'Chef Ranveer Brar',
                role: 'Michelin Consultant',
              },
              {
                quote: '"I have tried dozens of brands, but the curation of Kerala green cardamom by KOLBROS is unparalleled. The size of the pods, their intense floral sweetness, and absolute purity has transformed my family recipes and baking completely."',
                name: 'Aishwarya Ramachandran',
                role: 'Organic Lifestyle Author',
              },
              {
                quote: '"KOLBROS Alleppey Finger Turmeric curcumin percentage is highly therapeutic. Its dense, earth-ginger flavour profiles are exactly what genuine holistic recipes need to balance bodily energies."',
                name: 'Vikram Sethi',
                role: 'Ayurvedic Wellness Practitioner',
              },
            ].map((t, i) => (
              <div
                key={i}
                className="bg-[#faf7f2] p-6 sm:p-8 border border-zinc-100 rounded-xl flex flex-col justify-between items-center text-center"
              >
                <p className="text-zinc-600 text-xs sm:text-sm italic leading-relaxed mb-6 font-light">
                  {t.quote}
                </p>
                <div>
                  <div className="flex justify-center gap-0.5 mb-3">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3 h-3 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <h4 className="font-serif font-semibold text-zinc-900 tracking-wider text-sm sm:text-base">
                    {t.name}
                  </h4>
                  <p className="text-amber-600 text-[10px] sm:text-xs tracking-wider uppercase mt-1">
                    {t.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
