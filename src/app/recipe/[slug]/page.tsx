'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { mockRecipes } from '@/services/mockData';
import { Recipe } from '@/types';
import { ArrowLeft, Clock, Sparkles, ChefHat, CheckSquare } from 'lucide-react';

export default function RecipeDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    if (slug) {
      const found = mockRecipes.find((r) => r.slug === slug);
      if (found) {
        setRecipe(found);
      }
    }
  }, [slug]);

  if (!recipe) {
    return (
      <div className="pt-40 pb-24 text-center bg-[#faf7f2] min-h-screen flex flex-col items-center justify-center">
        <Sparkles className="w-12 h-12 text-amber-500 animate-spin mb-4" />
        <h2 className="text-2xl font-serif">Unrolling the spice parchment...</h2>
        <Link href="/recipes" className="text-amber-600 uppercase text-xs font-bold tracking-widest hover:underline mt-4">
          Back to Recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-4xl mx-auto px-6 mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-semibold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Recipes
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-6 bg-white border border-zinc-100 rounded-lg overflow-hidden shadow-sm">
        <div className="relative h-[400px] w-full">
          <img src={recipe.image} alt={recipe.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-xs uppercase tracking-widest bg-amber-500 text-black font-bold px-3 py-1 rounded">
              Signature Recipe
            </span>
            <h1 className="text-3xl md:text-5xl font-serif tracking-wide mt-2">{recipe.name}</h1>
          </div>
        </div>

        <div className="p-8 md:p-12 space-y-10">
          {/* Quick info row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-b border-zinc-100 pb-8 text-center text-zinc-700">
            <div className="flex flex-col items-center p-3 bg-zinc-50 rounded">
              <Clock className="w-5 h-5 text-amber-500 mb-1" />
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Prep Time</span>
              <p className="text-xs text-zinc-800 mt-1 font-semibold">{recipe.prepTime}</p>
            </div>
            <div className="flex flex-col items-center p-3 bg-zinc-50 rounded">
              <Clock className="w-5 h-5 text-amber-500 mb-1" />
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Cook Time</span>
              <p className="text-xs text-zinc-800 mt-1 font-semibold">{recipe.cookTime}</p>
            </div>
            <div className="flex flex-col items-center p-3 bg-zinc-50 rounded">
              <ChefHat className="w-5 h-5 text-amber-500 mb-1" />
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Difficulty</span>
              <p className="text-xs text-zinc-800 mt-1 font-semibold">{recipe.difficulty}</p>
            </div>
            <div className="flex flex-col items-center p-3 bg-zinc-50 rounded">
              <Sparkles className="w-5 h-5 text-amber-500 mb-1" />
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Servings</span>
              <p className="text-xs text-zinc-800 mt-1 font-semibold">{recipe.servings} Portions</p>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-zinc-900 mb-4">The Culinary Vision</h3>
            <p className="text-zinc-600 text-sm leading-relaxed font-light">{recipe.description}</p>
          </div>

          {/* Ingredients list */}
          <div>
            <h3 className="font-serif text-2xl text-zinc-900 mb-6 flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-amber-500" /> Sourced Ingredients
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700 bg-zinc-50/50 p-3 rounded border border-zinc-100">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions list */}
          <div>
            <h3 className="font-serif text-2xl text-zinc-900 mb-6">Step-by-Step Culinary Guidance</h3>
            <ol className="space-y-6">
              {recipe.instructions.map((inst, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 font-bold border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <div className="text-sm text-zinc-700 leading-relaxed pt-1.5 font-light">
                    {inst}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
