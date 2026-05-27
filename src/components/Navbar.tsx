'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X, User, Sparkles, ChevronDown, Leaf, BookOpen, Star, Package, Flame } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { woocommerceService } from '@/services/woocommerce';
import { Product } from '@/types';

const shopLinks = [
  { label: 'Whole Spices', href: '/category/whole-spices', icon: Leaf, desc: 'Hand-picked raw pods & seeds' },
  { label: 'Ground Spices', href: '/category/ground-spices', icon: Flame, desc: 'Stone-ground aromatic powders' },
  { label: 'Kerala Special', href: '/category/kerala-special', icon: Star, desc: 'High-altitude Wayanad harvest' },
  { label: 'All Products', href: '/shop', icon: Package, desc: 'Browse the full collection' },
];

const exploreLinks = [
  { label: 'Our Story', href: '/about', desc: 'The Kerala heritage saga' },
  { label: 'Gourmet Recipes', href: '/recipes', desc: 'Chef-curated spice pairings' },
  { label: 'Spice Chronicles', href: '/blog', desc: 'Deep dives into origin & flavour' },
  { label: 'FAQ', href: '/faq', desc: 'Curcumin, quality & sourcing' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pathname = usePathname();
  const cart = useCartStore((state) => state.cart);
  const wishlist = useCartStore((state) => state.wishlist);
  const user = useCartStore((state) => state.user);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (!searchQuery.trim()) { setSearchResults([]); return; }
    const t = setTimeout(async () => {
      setLoadingSearch(true);
      try { setSearchResults(await woocommerceService.searchProducts(searchQuery)); }
      catch (e) { console.error(e); }
      finally { setLoadingSearch(false); }
    }, 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const handleDropdownEnter = (key: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setActiveDropdown(key);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');
  // Show dark pill on any non-homepage page, or when user has scrolled down on the homepage
  const isDark = scrolled || pathname !== '/';

  return (
    <>
      {/* ─── Main Header ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isDark ? 'py-3' : 'py-5'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 flex items-center justify-between transition-all duration-500 ${
            isDark
              ? 'bg-[#0e0d0b]/90 backdrop-blur-xl border border-white/8 rounded-2xl shadow-2xl shadow-black/50 px-5 py-3'
              : 'bg-transparent'
          }`}
        >

          {/* ── Logo ── */}
          <Link href="/" className="group relative flex flex-col shrink-0 z-10">
            <span className="text-[22px] font-serif font-bold tracking-[0.25em] text-white group-hover:text-amber-400 transition-all duration-300">
              KOLBROS
            </span>
            <span className="text-[8px] font-sans tracking-[0.5em] text-amber-500/70 -mt-0.5 uppercase">
              Kerala Premium Spices
            </span>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-1">

            {/* Shop — mega dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter('shop')}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-sans tracking-wider uppercase transition-all duration-200 ${
                  isActive('/shop') || isActive('/category')
                    ? 'text-amber-400 bg-amber-500/10'
                    : 'text-zinc-300 hover:text-white hover:bg-white/7'
                }`}
              >
                <span>Shop</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'shop' ? 'rotate-180 text-amber-400' : ''}`}
                />
              </button>

              <AnimatePresence>
                {activeDropdown === 'shop' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute top-full left-0 mt-3 w-72 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl shadow-black/60 p-3 overflow-hidden"
                    onMouseEnter={() => handleDropdownEnter('shop')}
                    onMouseLeave={handleDropdownLeave}
                  >
                    {/* Gold accent bar */}
                    <div className="h-0.5 w-12 bg-gradient-to-r from-amber-500 to-amber-300 rounded-full mx-3 mb-3" />
                    {shopLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/7 group transition-all duration-150"
                        >
                          <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0 group-hover:bg-amber-500/20 transition-colors">
                            <Icon className="w-4 h-4 text-amber-400" />
                          </div>
                          <div>
                            <p className="text-white text-sm font-medium leading-none">{link.label}</p>
                            <p className="text-zinc-500 text-[11px] mt-0.5">{link.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Explore — dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter('explore')}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-sans tracking-wider uppercase transition-all duration-200 ${
                  isActive('/about') || isActive('/recipes') || isActive('/blog') || isActive('/faq')
                    ? 'text-amber-400 bg-amber-500/10'
                    : 'text-zinc-300 hover:text-white hover:bg-white/7'
                }`}
              >
                <span>Explore</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'explore' ? 'rotate-180 text-amber-400' : ''}`}
                />
              </button>

              <AnimatePresence>
                {activeDropdown === 'explore' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute top-full left-0 mt-3 w-64 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl shadow-black/60 p-3"
                    onMouseEnter={() => handleDropdownEnter('explore')}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <div className="h-0.5 w-12 bg-gradient-to-r from-amber-500 to-amber-300 rounded-full mx-3 mb-3" />
                    {exploreLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block px-3 py-2.5 rounded-xl hover:bg-white/7 group transition-all duration-150"
                      >
                        <p className="text-white text-sm font-medium leading-none group-hover:text-amber-400 transition-colors">{link.label}</p>
                        <p className="text-zinc-500 text-[11px] mt-0.5">{link.desc}</p>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Contact — standalone */}
            <Link
              href="/contact"
              className={`px-4 py-2 rounded-xl text-[13px] font-sans tracking-wider uppercase transition-all duration-200 ${
                isActive('/contact')
                  ? 'text-amber-400 bg-amber-500/10'
                  : 'text-zinc-300 hover:text-white hover:bg-white/7'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* ── Action Icons ── */}
          <div className="flex items-center gap-1.5 text-white">

            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-white/10 hover:text-amber-400 transition-all duration-200"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-white/10 hover:text-amber-400 transition-all duration-200"
            >
              <Heart className="w-4.5 h-4.5" />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span
                    key="wish-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 bg-amber-500 text-black text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center leading-none"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-white/10 hover:text-amber-400 transition-all duration-200"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key="cart-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 bg-amber-500 text-black text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center leading-none"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* User */}
            <Link
              href={user ? '/dashboard' : '/login'}
              className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-white/10 hover:text-amber-400 transition-all duration-200"
            >
              <User className="w-4.5 h-4.5" />
            </Link>

            {/* Divider */}
            <div className="w-px h-5 bg-white/10 mx-1 hidden lg:block" />

            {/* Shop CTA pill */}
            <Link
              href="/shop"
              className="hidden lg:flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-black text-[12px] font-bold tracking-widest uppercase rounded-xl transition-all duration-200 shadow-lg shadow-amber-500/20"
            >
              Shop Now
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-white/10 transition-all duration-200 ml-1"
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen
                  ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X className="w-5 h-5" /></motion.span>
                  : <motion.span key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Menu className="w-5 h-5" /></motion.span>
                }
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* ─── Search Overlay ─── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/96 backdrop-blur-xl flex flex-col"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-6 md:px-16 pt-8 pb-6 border-b border-white/8">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-6 h-6 text-amber-400 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search Kerala harvests…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-white text-xl md:text-3xl font-serif tracking-wide placeholder:text-zinc-600 focus:ring-0"
                />
              </div>
              <button
                onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all ml-4"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results area */}
            <div className="flex-1 overflow-y-auto px-6 md:px-16 py-10">
              {loadingSearch && (
                <div className="flex items-center gap-3 text-zinc-400 text-base">
                  <Sparkles className="w-5 h-5 animate-spin text-amber-400" />
                  Sifting through Kerala harvest gardens…
                </div>
              )}

              {!loadingSearch && searchResults.length > 0 && (
                <>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-6">
                    {searchResults.length} Result{searchResults.length > 1 ? 's' : ''} found
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {searchResults.map((prod) => (
                      <Link
                        key={prod.id}
                        href={`/product/${prod.slug}`}
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                        className="group flex gap-4 bg-white/4 hover:bg-white/8 border border-white/6 hover:border-amber-500/30 rounded-xl p-4 transition-all duration-200"
                      >
                        <div className="w-16 h-16 rounded-lg bg-zinc-900 shrink-0 flex items-center justify-center overflow-hidden">
                          <img src={prod.images[0].src} alt={prod.images[0].alt} className="w-full h-full object-contain p-2" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-white text-sm font-serif leading-snug group-hover:text-amber-400 transition-colors line-clamp-1">
                            {prod.name}
                          </h4>
                          <p className="text-zinc-500 text-[11px] mt-0.5 line-clamp-1">{prod.shortDescription}</p>
                          <p className="text-amber-400 font-bold text-sm mt-1">${prod.price}.00</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </>
              )}

              {!loadingSearch && searchQuery.trim() && searchResults.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-zinc-500 text-lg font-serif">No spices matched "<span className="text-white">{searchQuery}</span>"</p>
                  <p className="text-zinc-600 text-sm mt-2">Try "Cardamom", "Turmeric", or "Black Pepper"</p>
                </div>
              )}

              {!searchQuery.trim() && (
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-6">Popular Searches</p>
                  <div className="flex flex-wrap gap-3">
                    {['Wayanad Cardamom', 'Alleppey Turmeric', 'Tellicherry Pepper', 'Kerala Cloves'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="px-4 py-2 rounded-full bg-white/5 hover:bg-amber-500/10 border border-white/8 hover:border-amber-500/30 text-zinc-300 hover:text-amber-400 text-sm transition-all duration-200"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Mobile Drawer ─── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-[45] bg-black/60 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 right-0 z-[46] w-full max-w-[340px] bg-[#0d0d0b] border-l border-white/6 flex flex-col"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 pt-6 pb-5 border-b border-white/6">
                <div>
                  <span className="text-white font-serif text-xl tracking-widest">KOLBROS</span>
                  <p className="text-[8px] text-amber-500/70 uppercase tracking-[0.4em]">Kerala Premium Spices</p>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer links */}
              <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
                <p className="text-[9px] uppercase tracking-widest text-zinc-600 font-bold px-3 pb-2">Collections</p>
                {shopLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5 group transition-all"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{link.label}</p>
                        <p className="text-zinc-500 text-[11px]">{link.desc}</p>
                      </div>
                    </Link>
                  );
                })}

                <div className="h-px bg-white/6 mx-3 my-4" />
                <p className="text-[9px] uppercase tracking-widest text-zinc-600 font-bold px-3 pb-2">Discover</p>
                {exploreLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between px-3 py-3 rounded-xl hover:bg-white/5 group transition-all"
                  >
                    <div>
                      <p className="text-white text-sm font-medium group-hover:text-amber-400 transition-colors">{link.label}</p>
                      <p className="text-zinc-500 text-[11px]">{link.desc}</p>
                    </div>
                  </Link>
                ))}

                <div className="h-px bg-white/6 mx-3 my-4" />
                <Link href="/contact" className="flex items-center justify-between px-3 py-3 rounded-xl hover:bg-white/5 transition-all">
                  <p className="text-white text-sm font-medium hover:text-amber-400 transition-colors">Contact Us</p>
                </Link>
              </div>

              {/* Drawer footer CTA */}
              <div className="px-4 pb-8 pt-4 border-t border-white/6">
                <Link
                  href="/shop"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-amber-500 hover:bg-amber-400 text-black text-xs font-black tracking-widest uppercase rounded-xl transition-all duration-200 shadow-lg shadow-amber-500/20"
                >
                  Shop Premium Spices
                </Link>
                <p className="text-center text-[9px] text-zinc-600 uppercase tracking-widest font-bold mt-4">
                  Sourced directly from Kerala, India
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
