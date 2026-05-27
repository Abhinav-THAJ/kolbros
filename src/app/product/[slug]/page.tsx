'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { mockProducts } from '@/services/mockData';
import { Product } from '@/types';
import { Star, Heart, ShoppingBag, ShieldCheck, RefreshCw, Truck, ArrowLeft, Check, Sparkles, MapPin, Wind, CalendarDays } from 'lucide-react';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useCartStore((state) => state.toggleWishlist);
  const isInWishlist = useCartStore((state) => state.isInWishlist);

  useEffect(() => {
    if (slug) {
      const prod = mockProducts.find((p) => p.slug === slug);
      if (prod) {
        setProduct(prod);
        if (prod.attributes[0]?.options[0]) {
          setSelectedVariant(prod.attributes[0].options[0]);
        }
      }
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="pt-40 pb-24 text-center bg-[#faf7f2] min-h-screen flex flex-col items-center justify-center">
        <Sparkles className="w-12 h-12 text-amber-500 animate-spin mb-4" />
        <h2 className="text-2xl font-serif mb-2">Searching the spice reserves...</h2>
        <p className="text-zinc-500 text-sm mb-6">We are fetching the product crop history for you.</p>
        <Link href="/shop" className="text-amber-600 uppercase text-xs font-bold tracking-widest hover:underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  const isFav = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-semibold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Spices
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Gallery */}
        <div className="flex flex-col gap-6">
          <div className="bg-white border border-zinc-100 rounded-lg p-8 flex items-center justify-center aspect-square shadow-sm relative overflow-hidden group">
            <img
              src={product.images[selectedImageIndex].src}
              alt={product.images[selectedImageIndex].alt}
              className="max-h-full max-w-full object-contain p-6 transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="flex gap-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`w-24 h-24 bg-white border rounded-lg p-2 flex items-center justify-center transition-all ${
                  selectedImageIndex === idx ? 'border-amber-500 ring-2 ring-amber-500/20' : 'border-zinc-200'
                }`}
              >
                <img src={img.src} alt={img.alt} className="max-h-full max-w-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col space-y-8 bg-white border border-zinc-100 rounded-lg p-8 shadow-sm">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-amber-600 font-semibold">{product.origin}</span>
            <h1 className="text-3xl md:text-5xl font-serif tracking-wide text-zinc-900 mt-2 mb-4">{product.name}</h1>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="text-xs text-zinc-500">(4.9 out of 5 from verified purchases)</span>
            </div>

            <div className="flex items-baseline gap-4 py-4 border-y border-zinc-100">
              <span className="text-3xl font-semibold text-zinc-900">${product.price}.00</span>
              <span className="text-zinc-400 line-through text-base">${product.regularPrice}.00</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded font-bold uppercase tracking-wider">
                15% off crop yield
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-zinc-800 font-semibold mb-2">Heritage Story & Flavor Profiles</h3>
            <p className="text-zinc-600 text-sm leading-relaxed font-light">{product.description}</p>
          </div>

          {/* Sourcing details badges */}
          <div className="grid grid-cols-3 gap-4 border-y border-zinc-100 py-6">
            <div className="flex flex-col items-center text-center p-3 bg-zinc-50 rounded">
              <MapPin className="w-5 h-5 text-amber-500 mb-1" />
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Origin</span>
              <p className="text-xs text-zinc-800 mt-1 font-medium">{product.origin.split('(')[0]}</p>
            </div>
            <div className="flex flex-col items-center text-center p-3 bg-zinc-50 rounded">
              <Wind className="w-5 h-5 text-amber-500 mb-1" />
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Aroma</span>
              <p className="text-xs text-zinc-800 mt-1 font-medium line-clamp-1">{product.aroma}</p>
            </div>
            <div className="flex flex-col items-center text-center p-3 bg-zinc-50 rounded">
              <CalendarDays className="w-5 h-5 text-amber-500 mb-1" />
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Harvest</span>
              <p className="text-xs text-zinc-800 mt-1 font-medium">{product.harvestSeason}</p>
            </div>
          </div>

          {/* Variants */}
          {product.attributes.map((attr, idx) => (
            <div key={idx}>
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-3 block">
                Select {attr.name}
              </span>
              <div className="flex gap-3">
                {attr.options.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedVariant(option)}
                    className={`px-4 py-2 text-xs uppercase tracking-widest font-semibold border rounded transition-all ${
                      selectedVariant === option
                        ? 'border-amber-600 bg-amber-50 text-amber-800 ring-2 ring-amber-600/10'
                        : 'border-zinc-200 hover:border-zinc-800 text-zinc-700'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Cart Quantity + Purchase */}
          <div className="flex items-center gap-6">
            <div className="flex items-center border border-zinc-200 rounded overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 hover:bg-zinc-50 border-r border-zinc-200 text-zinc-600 font-semibold"
              >
                -
              </button>
              <span className="px-6 py-2 text-zinc-900 font-semibold text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 hover:bg-zinc-50 border-l border-zinc-200 text-zinc-600 font-semibold"
              >
                +
              </button>
            </div>

            <div className="flex-1 flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 px-8 py-3 bg-amber-500 hover:bg-amber-600 text-black font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-amber-500/20"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" /> <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> <span>Add to Cart</span>
                  </>
                )}
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3 border rounded transition-all duration-300 ${
                  isFav ? 'bg-amber-50 text-amber-600 border-amber-600' : 'border-zinc-200 hover:border-zinc-800 text-zinc-600'
                }`}
                title="Add to Wishlist"
              >
                <Heart className="w-5 h-5 fill-current" />
              </button>
            </div>
          </div>

          {/* Shipping promise */}
          <div className="border-t border-zinc-100 pt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-zinc-500 text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>Certified Organic Cultivars</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-amber-500" />
              <span>Double-Sealed Purity Lock</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-500" />
              <span>Worldwide Secure Air Cargo</span>
            </div>
          </div>
        </div>
      </div>

      {/* Culinary lab nutritional analysis */}
      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div className="bg-white border border-zinc-100 rounded-lg p-8 shadow-sm">
          <h3 className="font-serif text-2xl tracking-wide text-zinc-900 mb-6">Culinary Lab Analytical Index</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-zinc-600 text-sm leading-relaxed mb-6 font-light">
                Our chemical analysis parameters are conducted per harvested crop patch. We prioritize preservation of bioactive eugenol, gingerol, curcumin, and piperine compounds.
              </p>
              <table className="w-full text-sm text-zinc-700">
                <tbody>
                  {product.nutritionalInfo.map((info, idx) => (
                    <tr key={idx} className="border-b border-zinc-100">
                      <td className="py-3 font-semibold text-zinc-800 pr-4">{info.label}</td>
                      <td className="py-3 text-zinc-600 text-right">{info.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-[#faf7f2] rounded-lg p-6 flex flex-col justify-center border border-zinc-200/60">
              <h4 className="font-serif text-lg tracking-wider text-amber-600 mb-2">Sustainable Kerala Harvester Legacy</h4>
              <p className="text-zinc-500 text-xs leading-relaxed font-light">
                Each KOLBROS batch holds a traceable organic farm pass code, allowing multi-generational premium pricing to flow completely transparently to the growers of Kerala's sacred high-range hills. Clean agricultural practices are our utmost baseline guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
