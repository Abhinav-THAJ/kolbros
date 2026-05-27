'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { woocommerceService } from '@/services/woocommerce';
import { Sparkles, ArrowRight, ShieldCheck, Compass, CheckCircle } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const addOrder = useCartStore((state) => state.addOrder);

  const [fullName, setFullName] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState('');

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + shipping + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setLoading(true);
    try {
      const order = await woocommerceService.createOrder({
        total: grandTotal,
        items: cart,
        shippingAddress: {
          fullName,
          addressLine1,
          city,
          state: '',
          postalCode,
          country
        }
      });
      addOrder(order);
      setCreatedOrderId(order.id);
      setSuccess(true);
      clearCart();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="pt-40 pb-24 text-center bg-[#faf7f2] min-h-screen flex flex-col items-center justify-center">
        <div className="p-4 bg-emerald-100 text-emerald-800 rounded-full mb-6">
          <CheckCircle className="w-16 h-16" />
        </div>
        <h1 className="text-3xl md:text-5xl font-serif text-zinc-900 mb-2">Order Confirmed Successfully</h1>
        <p className="text-zinc-500 text-sm max-w-md mx-auto mb-6">
          Your premium spices are now being curated in our Wayanad packaging base. Your unique tracker is{' '}
          <span className="font-bold text-amber-600">{createdOrderId}</span>.
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => router.push('/dashboard')}
            className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-black font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300 shadow-md"
          >
            Go to Dashboard
          </button>
          <button
            onClick={() => router.push('/shop')}
            className="px-8 py-3 border border-zinc-200 hover:border-zinc-800 text-zinc-700 font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300"
          >
            Continue Sourcing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-serif tracking-wide text-zinc-900 mb-12">Secured Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Shipping Form */}
          <div className="lg:col-span-7 bg-white border border-zinc-100 rounded-lg p-8 shadow-sm">
            <h2 className="font-serif text-2xl tracking-wide text-zinc-900 mb-6">1. Shipping & Logistics</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-2 block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-2 block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-2 block">Street Address</label>
                <input
                  type="text"
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-amber-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-2 block">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-2 block">Postal Code</label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-2 block">Country</label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-zinc-100">
                <h2 className="font-serif text-2xl tracking-wide text-zinc-900 mb-6">2. Simulated Payment Method</h2>
                <div className="bg-[#faf7f2] border border-amber-500/20 rounded p-6 mb-6">
                  <span className="text-[10px] text-amber-700 font-bold uppercase tracking-widest block mb-2">Simulated Secured Gateway</span>
                  <p className="text-zinc-500 text-xs leading-relaxed font-light">
                    KOLBROS processes high-grade export orders under SSL sandbox protection. No money will be transacted. Just click order to complete.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || cart.length === 0}
                className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-black font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-amber-500/25 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" /> <span>Validating Harvest Reserves...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Secured Order</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Checkout Receipt Summary */}
          <div className="lg:col-span-5 bg-white border border-zinc-100 rounded-lg p-8 shadow-sm h-fit space-y-6">
            <h2 className="font-serif text-2xl tracking-wide text-zinc-900">Your Selection</h2>
            <div className="w-12 h-0.5 bg-amber-500" />

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
              {cart.map((item, i) => (
                <div key={i} className="flex gap-4 items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex gap-3 items-center">
                    <div className="w-12 h-12 bg-zinc-50 rounded flex items-center justify-center p-1.5 border border-zinc-100">
                      <img src={item.product.images[0].src} alt={item.product.images[0].alt} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-zinc-800 line-clamp-1">{item.product.name}</h4>
                      <p className="text-[10px] text-zinc-400 font-medium">Qty: {item.quantity} • {item.selectedVariant}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-zinc-900">${item.product.price * item.quantity}.00</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 text-xs text-zinc-600 pt-4 border-t border-zinc-100">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal}.00</span>
              </div>
              <div className="flex justify-between">
                <span>Direct Wayanad Cargo (Shipping)</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tariffs (Tax)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-baseline text-zinc-900 font-bold text-base pt-4 border-t border-zinc-100">
              <span>Order Grand Total</span>
              <span className="text-xl text-amber-600 font-serif">${grandTotal.toFixed(2)}</span>
            </div>

            <div className="pt-6 border-t border-zinc-100 flex items-center gap-2 text-zinc-500 text-[10px] uppercase tracking-widest font-semibold justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> SSL Sandbox Encrypted
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
