'use client';

import React from 'react';
import Link from 'next/link';
import { mockRecipes } from '@/services/mockData';
import { ChefHat, ArrowRight, Sparkles, Compass } from 'lucide-react';

export default function RecipesPage() {
  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <span className="text-xs uppercase tracking-[0.25em] text-amber-600 font-sans font-semibold">The Culinary Library</span>
        <h1 className="text-4xl md:text-6xl font-serif tracking-wide mt-2">Gourmet Spice Recipes</h1>
        <p className="text-zinc-500 text-sm max-w-xl mx-auto mt-4 font-light leading-relaxed">
          Unlock the majestic culinary possibilities of high-curcumin and high-essential-oil spices.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-6 space-y-12">
        {mockRecipes.map((recipe) => (
          <div key={recipe.id} className="bg-white border border-zinc-100 rounded-xl overflow-hidden shadow-md grid grid-cols-1 md:grid-cols-2 items-center">
            <div className="h-[360px] w-full relative">
              <img src={recipe.image} alt={recipe.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="p-8 flex flex-col space-y-5">
              <div className="flex items-center gap-3 text-xs text-amber-600 font-semibold uppercase tracking-wider">
                <span className="bg-amber-500/10 px-3 py-1 rounded-full">{recipe.difficulty}</span>
                <span>{recipe.prepTime} Prep • {recipe.cookTime} Cook</span>
              </div>

              <h3 className="text-2xl font-serif text-zinc-900 leading-tight">{recipe.name}</h3>
              <p className="text-zinc-500 text-xs leading-relaxed font-light line-clamp-3">{recipe.description}</p>

              <div className="flex gap-2 pt-2">
                {recipe.featuredSpices.map((spice, idx) => (
                  <span key={idx} className="text-[10px] bg-zinc-100 text-zinc-600 px-2.5 py-1 rounded font-semibold uppercase">
                    {spice}
                  </span>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  href={`/recipe/${recipe.slug}`}
                  className="px-5 py-2.5 bg-zinc-950 hover:bg-black text-white font-sans font-semibold tracking-widest text-[10px] uppercase rounded transition-all duration-300 inline-flex items-center gap-2"
                >
                  <span>Cook signature dish</span>
                  <ChefHat className="w-4 h-4 text-amber-500" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
