'use client';

import React from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { ShoppingBag, Trash2, ArrowRight, Sparkles, Compass } from 'lucide-react';

export default function CartPage() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + shipping + tax;

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif tracking-wide text-zinc-900 mb-12">Your Curated Cart</h1>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-zinc-100 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm hover:border-amber-500/20 transition-all duration-300"
                >
                  <div className="flex items-center gap-6 w-full">
                    <div className="w-20 h-20 bg-[#faf7f2] rounded flex-shrink-0 flex items-center justify-center p-2">
                      <img
                        src={item.product.images[0].src}
                        alt={item.product.images[0].alt}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">
                        {item.product.origin}
                      </span>
                      <h3 className="font-serif text-lg text-zinc-900 hover:text-amber-600 transition-colors">
                        <Link href={`/product/${item.product.slug}`}>{item.product.name}</Link>
                      </h3>
                      {item.selectedVariant && (
                        <p className="text-xs text-amber-600 font-semibold tracking-wider uppercase mt-1">
                          {item.selectedVariant}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full md:w-auto gap-8">
                    {/* Quantity controls */}
                    <div className="flex items-center border border-zinc-200 rounded overflow-hidden bg-zinc-50">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedVariant)}
                        className="px-3 py-1.5 hover:bg-zinc-100 border-r border-zinc-200 text-zinc-600 text-xs font-bold"
                      >
                        -
                      </button>
                      <span className="px-4 py-1.5 text-zinc-950 font-bold text-xs">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedVariant)}
                        className="px-3 py-1.5 hover:bg-zinc-100 border-l border-zinc-200 text-zinc-600 text-xs font-bold"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right flex-shrink-0 min-w-[80px]">
                      <p className="text-zinc-900 font-semibold">${item.product.price * item.quantity}.00</p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedVariant)}
                      className="p-2 hover:bg-red-50 hover:text-red-600 text-zinc-400 rounded transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="bg-white border border-zinc-100 rounded-lg p-8 shadow-sm h-fit space-y-6">
              <h2 className="font-serif text-2xl tracking-wide text-zinc-900">Receipt Summary</h2>
              <div className="w-12 h-0.5 bg-amber-500" />

              <div className="space-y-3 text-sm text-zinc-600 border-b border-zinc-100 pb-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-zinc-800">${subtotal}.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sourced Logistics (Shipping)</span>
                  <span className="font-semibold text-zinc-800">
                    {shipping === 0 ? 'FREE (Above $50)' : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Surcharges (Tax)</span>
                  <span className="font-semibold text-zinc-800">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline text-zinc-900 font-bold text-lg pt-2">
                <span>Grand Total</span>
                <span className="text-2xl text-amber-600 font-serif">${grandTotal.toFixed(2)}</span>
              </div>

              <div className="pt-4">
                <Link
                  href="/checkout"
                  className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-black font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-amber-500/25"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {subtotal < 50 && (
                <p className="text-zinc-500 text-xs text-center flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Squeeze in another ${50 - subtotal} for FREE worldwide cargo.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white border border-zinc-100 rounded-lg p-16 text-center max-w-2xl mx-auto shadow-sm">
            <ShoppingBag className="w-12 h-12 text-zinc-300 mx-auto mb-4 animate-pulse" />
            <h2 className="font-serif text-2xl mb-2">Your Spice Cart is Empty</h2>
            <p className="text-zinc-500 text-sm mb-8">
              Explore our pristine Malabar Coast harvest selections and discover rich aromas.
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
