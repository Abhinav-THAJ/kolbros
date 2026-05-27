'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { Compass, Sparkles, KeyRound } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const setUser = useCartStore((state) => state.setUser);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setUser({
        id: 'u-77',
        email: email || 'abhinav@kolbros-culinary.com',
        name: 'Abhinav Nair',
        role: 'Premium Connoisseur'
      });
      setLoading(false);
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen flex items-center justify-center">
      <div className="bg-white border border-zinc-100 rounded-lg p-8 shadow-sm max-w-md w-full text-center space-y-6">
        <div>
          <Compass className="w-12 h-12 text-amber-500 mx-auto mb-3 animate-spin-slow" />
          <h1 className="text-3xl font-serif text-zinc-950">Connoisseur Portal</h1>
          <p className="text-zinc-500 text-xs uppercase tracking-widest font-semibold mt-1">
            KOLBROS Secure Headless Gateway
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-left">
          <div>
            <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-2 block">
              Registered Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. abhinav@kolbros-culinary.com"
              className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-amber-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-2 block">
              Vault Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-amber-500 focus:bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 text-black font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-amber-500/25 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" /> <span>Securing Vault Session...</span>
              </>
            ) : (
              <>
                <span>Access Portal</span>
              </>
            )}
          </button>
        </form>

        <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-1.5 pt-4 border-t border-zinc-100">
          <KeyRound className="w-3.5 h-3.5 text-amber-500" /> SSL Sandbox Guarded
        </p>
      </div>
    </div>
  );
}
