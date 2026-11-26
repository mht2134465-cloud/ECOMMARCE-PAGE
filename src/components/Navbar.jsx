import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, X, Menu, ChevronDown } from 'lucide-react';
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
  onSelectCategory,
  onOpenDashboard
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const navLinks = [
    { label: 'Collection', href: '#catalog', onClick: () => onSelectCategory('all') },
    { label: 'Engineering', href: '#craft' },
    { label: 'Listening room', href: '#listening-room' },
    { label: 'Reviews', href: '#reviews' },
    {
      label: 'Dashboard',
      href: '#dashboard',
      onClick: (e) => {
        if (e) e.preventDefault();
        if (onOpenDashboard) onOpenDashboard();
      }
    }
  ];

  const handleLinkClick = (link, e) => {
    if (link.onClick) link.onClick(e);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#161513]/95 backdrop-blur-sm border-b border-[#efe9de]/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Mobile Trigger & Desktop Nav */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#aaa398] hover:text-[#efe9de] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <nav className="hidden lg:flex items-center gap-6 text-[14px] text-[#aaa398]">
              {navLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  onClick={(e) => handleLinkClick(link, e)}
                  className="hover:text-[#efe9de] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center: Brand Wordmark */}
          <div className="text-center">
            <a href="#" className="inline-block group focus:outline-none">
              <div className="text-base sm:text-lg font-medium tracking-[0.16em] text-[#efe9de] font-editorial uppercase flex items-center justify-center gap-1.5">
                <span>MH</span>
                <span className="font-sans font-light tracking-[0.2em] text-[#efe9de]">Technologies</span>
              </div>
              <div className="text-[9px] tracking-[0.28em] text-[#8a847a] uppercase -mt-0.5">
                Acoustic Architecture • Copenhagen
              </div>
            </a>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Search Input Button */}
            <div className="relative">
              {searchOpen ? (
                <div className="flex items-center bg-[#1c1a18] border border-[#efe9de]/15 rounded-lg px-3 py-1.5 w-44 sm:w-56">
                  <Search className="w-3.5 h-3.5 text-[#8a847a] mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search systems"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="bg-transparent text-xs text-[#efe9de] placeholder-[#8a847a] focus:outline-none w-full"
                  />
                  <button
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="text-[#8a847a] hover:text-[#efe9de] p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-[#aaa398] hover:text-[#efe9de] rounded-lg transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Currency Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1.5 text-xs text-[#aaa398] hover:text-[#efe9de] px-2.5 py-1.5 rounded-lg border border-[#efe9de]/[0.08] hover:border-[#efe9de]/20 transition-colors font-mono-nums"
              >
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3 text-[#8a847a]" />
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-[#1c1a18] border border-[#efe9de]/10 rounded-lg shadow-xl py-1 z-50">
                  {Object.entries(CURRENCIES).map(([code, info]) => (
                    <button
                      key={code}
                      onClick={() => {
                        setCurrency(code);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between transition-colors ${
                        currency === code ? 'text-[#efe9de] bg-[#262421]' : 'text-[#aaa398] hover:text-[#efe9de]'
                      }`}
                    >
                      <span>{code}</span>
                      <span className="text-[#8a847a] font-mono-nums">{info.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-[#aaa398] hover:text-[#efe9de] rounded-lg transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-[#c59b4b] text-[#161513] text-[9px] font-bold flex items-center justify-center font-mono-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Bag Button */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-[#262421] hover:bg-[#312e2a] border border-[#efe9de]/[0.08] text-[#efe9de] px-3.5 py-1.5 rounded-lg transition-colors"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="w-4 h-4 text-[#aaa398]" />
              <span className="text-xs font-mono-nums">
                {cartCount === 0 ? 'Bag' : cartCount}
              </span>
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#12110f] border-b border-[#efe9de]/10 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={(e) => handleLinkClick(link, e)}
                className="text-base text-[#efe9de] hover:text-[#c59b4b] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 flex items-center justify-between text-xs text-[#aaa398] border-t border-[#efe9de]/[0.08]">
            <span>Currency</span>
            <div className="flex gap-2">
              {Object.keys(CURRENCIES).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-1 rounded border text-xs font-mono-nums ${
                    currency === c ? 'border-[#c59b4b] text-[#efe9de]' : 'border-[#efe9de]/10 text-[#8a847a]'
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
