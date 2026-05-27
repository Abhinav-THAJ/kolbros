'use client';

import React, { useState } from 'react';
import { Compass, Sparkles, MapPin, Mail, Phone, Clock } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setMsg('');
  };

  return (
    <div className="pt-32 pb-24 bg-[#faf7f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-600 font-sans font-semibold">Get in Touch</span>
          <h1 className="text-4xl md:text-6xl font-serif tracking-wide mt-2">Connect With KOLBROS</h1>
          <p className="text-zinc-500 text-sm max-w-xl mx-auto mt-4 font-light leading-relaxed">
            Inquire about custom bulk blends, holiday gifting curations, or wholesale export volumes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sourcing base details */}
          <div className="lg:col-span-5 bg-white border border-zinc-100 rounded-lg p-8 shadow-sm space-y-8">
            <h3 className="font-serif text-2xl text-zinc-950 pb-3 border-b border-zinc-100">Global Offices</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-zinc-800 uppercase tracking-widest">Kerala Sourcing Hub</h4>
                  <p className="text-zinc-500 text-xs mt-1 leading-relaxed">
                    KOLBROS Plantation Base, Hilly Range Road, Wayanad, Kerala, 670645, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-zinc-800 uppercase tracking-widest">Digital Mailbox</h4>
                  <p className="text-zinc-500 text-xs mt-1">sourcing@kolbros-organic.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-zinc-800 uppercase tracking-widest">Customer Hotline</h4>
                  <p className="text-zinc-500 text-xs mt-1">+91 (4936) 240 770</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-zinc-800 uppercase tracking-widest">Lab Operating Hours</h4>
                  <p className="text-zinc-500 text-xs mt-1">Monday - Friday: 09:00 AM - 05:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7 bg-white border border-zinc-100 rounded-lg p-8 shadow-sm">
            <h3 className="font-serif text-2xl text-zinc-950 mb-6">Culinary Inquiry Form</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-2 block">Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-amber-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-2 block">Email Address</label>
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
                <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-2 block">Inquiry / Message</label>
                <textarea
                  required
                  rows={5}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Share details on spice custom blends or wholesale order requirements..."
                  className="w-full bg-zinc-50 border border-zinc-200 rounded px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-amber-500 focus:bg-white placeholder:text-zinc-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-black font-sans font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-amber-500/25"
              >
                <span>Submit Inquiry</span>
              </button>

              {sent && (
                <p className="text-emerald-600 text-xs font-semibold uppercase tracking-wider text-center flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500 animate-spin" /> Message transmitted successfully.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
