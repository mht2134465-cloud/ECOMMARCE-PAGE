import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, X, Menu, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { CURRENCIES } from '../data/products';

export default function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  currency,
  setCurrency,
  searchQuery,
  setSearchQuery,
  onSelectCategory
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const navLinks = [
    { label: 'All Instruments', href: '#catalog', onClick: () => onSelectCategory('all') },
    { label: 'Studio Over-Ear', href: '#catalog', onClick: () => onSelectCategory('over-ear') },
    { label: 'In-Ear Ceramic', href: '#catalog', onClick: () => onSelectCategory('in-ear') },
    { label: 'Architectural Audio', href: '#catalog', onClick: () => onSelectCategory('architectural') },
    { label: 'Craft & Anatomy', href: '#craft' },
    { label: 'Listening Room', href: '#listening-room' },
    { label: 'Reviews', href: '#reviews' }
  ];

  const handleLinkClick = (link) => {
    if (link.onClick) link.onClick();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0b0c0e]/90 backdrop-blur-md border-b border-white/[0.08] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Mobile menu trigger & Desktop Nav */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-300 hover:text-white transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-[13px] tracking-wide text-neutral-300">
              <a
                href="#catalog"
                onClick={() => onSelectCategory('all')}
                className="hover:text-[#c7a762] transition-colors py-1 relative group"
              >
                Collection
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#c7a762] transition-all group-hover:w-full"></span>
              </a>
              <a
                href="#craft"
                className="hover:text-[#c7a762] transition-colors py-1 relative group"
              >
                Acoustic Engineering
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#c7a762] transition-all group-hover:w-full"></span>
              </a>
              <a
                href="#listening-room"
                className="hover:text-[#c7a762] transition-colors py-1 relative group"
              >
                Listening Room
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#c7a762] transition-all group-hover:w-full"></span>
              </a>
              <a
                href="#reviews"
                className="hover:text-[#c7a762] transition-colors py-1 relative group"
              >
                Accolades
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#c7a762] transition-all group-hover:w-full"></span>
              </a>
            </nav>
          </div>

          {/* Center: Brand Wordmark */}
          <div className="text-center">
            <a href="#" className="inline-block group focus:outline-none">
              <div className="text-xl sm:text-2xl font-semibold tracking-[0.22em] text-white uppercase group-hover:text-neutral-200 transition-colors font-display">
                AETHER
              </div>
              <div className="text-[9px] tracking-[0.35em] text-[#c7a762] uppercase -mt-0.5">
                Atelier • Copenhagen
              </div>
            </a>
          </div>

          {/* Right: Actions (Search, Currency, Wishlist, Cart) */}
          <div className="flex items-center gap-3 sm:gap-5">
            
            {/* Search Input Button */}
            <div className="relative">
              {searchOpen ? (
                <div className="flex items-center bg-[#171a21] border border-white/20 rounded-full px-3 py-1.5 w-48 sm:w-64 transition-all">
                  <Search className="w-3.5 h-3.5 text-neutral-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search systems..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="bg-transparent text-xs text-white placeholder-neutral-500 focus:outline-none w-full"
                  />
                  <button
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="text-neutral-400 hover:text-white p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-full transition-colors"
                  aria-label="Search"
                  title="Search instruments"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Currency Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1 text-xs text-neutral-300 hover:text-white px-2 py-1.5 rounded border border-white/[0.08] hover:border-white/20 transition-all font-mono-nums"
              >
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-[#16181f] border border-white/10 rounded-lg shadow-2xl py-1 z-50">
                  {Object.entries(CURRENCIES).map(([code, info]) => (
                    <button
                      key={code}
                      onClick={() => {
                        setCurrency(code);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors ${
                        currency === code ? 'text-[#c7a762] bg-white/[0.04] font-medium' : 'text-neutral-300 hover:bg-white/[0.02] hover:text-white'
                      }`}
                    >
                      <span>{code}</span>
                      <span className="text-neutral-500">{info.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-neutral-300 hover:text-white hover:bg-white/[0.04] rounded-full transition-colors"
              aria-label="Wishlist"
              title="Saved Instruments"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#c7a762] text-black text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2.5 bg-[#171a21] hover:bg-[#20242e] border border-white/[0.09] hover:border-[#c7a762]/50 text-white px-3.5 py-2 rounded-full transition-all group"
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-[#c7a762] group-hover:scale-105 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#c7a762] text-black text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-xs font-medium tracking-wide">
                {cartCount === 0 ? 'Bag' : `${cartCount} in Bag`}
              </span>
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0e1014] border-b border-white/10 px-6 py-6 space-y-4">
          <div className="text-xs uppercase tracking-widest text-[#c7a762] font-semibold mb-2">
            Atelier Navigation
          </div>
          <div className="flex flex-col space-y-3">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={() => handleLinkClick(link)}
                className="text-base text-neutral-200 hover:text-[#c7a762] transition-colors py-1 border-b border-white/[0.04]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 flex items-center justify-between text-xs text-neutral-400">
            <span>Currency:</span>
            <div className="flex gap-2">
              {Object.keys(CURRENCIES).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-1 rounded border ${
                    currency === c ? 'border-[#c7a762] text-[#c7a762]' : 'border-white/10 text-neutral-400'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
