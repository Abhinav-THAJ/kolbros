'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { User, ShoppingBag, Truck, Compass, KeyRound, UserCheck, Star } from 'lucide-react';

export default function UserDashboard() {
  const router = useRouter();
  const user = useCartStore((state) => state.user);
  const setUser = useCartStore((state) => state.setUser);
  const orders = useCartStore((state) => state.orders);

  useEffect(() => {
    // Autogenerate a premium mock user if none exists so they can interact seamlessly
    if (!user) {
      setUser({
        id: 'u-77',
        email: 'abhinav@kolbros-culinary.com',
        name: 'Abhinav Nair',
        role: 'Premium Connoisseur'
      });
    }
  }, [user]);

  const handleLogout = () => {
    setUser(null);
    router.push('/');
  };

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-amber-600 font-sans font-semibold">Welcome Back</span>
            <h1 className="text-4xl md:text-5xl font-serif tracking-wide text-zinc-900 mt-2">
              {user?.name || 'Spice Connoisseur'}
            </h1>
            <p className="text-zinc-500 text-xs mt-1 uppercase tracking-widest font-semibold flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" /> Account Class: {user?.role}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-2.5 border border-zinc-300 hover:border-zinc-800 text-zinc-700 text-xs font-semibold uppercase tracking-widest rounded transition-all duration-300"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* User Details Sidebar */}
          <div className="bg-white border border-zinc-100 rounded-lg p-8 shadow-sm h-fit space-y-6">
            <h3 className="font-serif text-xl tracking-wider text-zinc-900 pb-3 border-b border-zinc-100">
              Connoisseur Dossier
            </h3>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Registered Email</span>
                <p className="text-sm font-semibold text-zinc-800">{user?.email}</p>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Security Level</span>
                <p className="text-sm font-semibold text-zinc-800 flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5 text-amber-500" /> Multi-Factor Enabled
                </p>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Spice Plantation Pass</span>
                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                  As a Premium Connoisseur, you hold priority allocation on limited Wayanad cardamon winter harvest allotments.
                </p>
              </div>
            </div>
          </div>

          {/* Sourced Orders List */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-zinc-100 rounded-lg p-8 shadow-sm">
              <h3 className="font-serif text-2xl tracking-wide text-zinc-900 mb-6 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-500" /> Sourced Spice Harvests
              </h3>

              {orders.length > 0 ? (
                <div className="space-y-6">
                  {orders.map((ord) => (
                    <div key={ord.id} className="border border-zinc-100 rounded p-6 bg-zinc-50/50 space-y-4">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 pb-3 border-b border-zinc-100">
                        <div>
                          <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Order Reference</span>
                          <h4 className="font-serif text-base text-zinc-950 font-bold">{ord.id}</h4>
                        </div>
                        <div>
                          <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Date Dispatched</span>
                          <p className="text-xs text-zinc-700">{ord.date}</p>
                        </div>
                        <div>
                          <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Security Status</span>
                          <span className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest bg-amber-100 text-amber-800 rounded block mt-0.5">
                            {ord.status}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {ord.items.map((item, i) => (
                          <div key={i} className="flex justify-between items-center text-xs">
                            <span className="text-zinc-700">
                              {item.product.name} <span className="text-amber-600 font-bold">x {item.quantity}</span>
                            </span>
                            <span className="font-semibold text-zinc-950">${item.product.price * item.quantity}.00</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-baseline pt-3 border-t border-zinc-100 text-sm">
                        <span className="font-bold text-zinc-900">Total Investment</span>
                        <span className="text-base text-amber-600 font-serif font-bold">${ord.total.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Compass className="w-12 h-12 text-zinc-300 mx-auto mb-3 animate-spin-slow" />
                  <h4 className="font-serif text-lg text-zinc-800 mb-1">No Orders Logged</h4>
                  <p className="text-zinc-500 text-xs mb-4">You have not initiated any spice shipments yet.</p>
                  <button
                    onClick={() => router.push('/shop')}
                    className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-black text-[10px] font-bold uppercase tracking-widest rounded transition-colors"
                  >
                    Start Sourcing
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
