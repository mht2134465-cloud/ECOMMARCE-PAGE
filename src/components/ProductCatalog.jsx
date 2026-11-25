import React, { useState } from 'react';
import { Heart, Star, Eye, ShoppingBag, Check, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { CURRENCIES } from '../data/products';

export default function ProductCatalog({
  products,
  onAddToCart,
  onOpenQuickView,
  wishlist,
  onToggleWishlist,
  currency,
  selectedCategory,
  onSelectCategory,
  searchQuery
}) {
  const [sortBy, setSortBy] = useState('featured');
  const [selectedFinishes, setSelectedFinishes] = useState({});
  const [addedIds, setAddedIds] = useState({});

  const currInfo = CURRENCIES[currency] || CURRENCIES.USD;

  const categories = [
    { id: 'all', label: 'All Systems' },
    { id: 'over-ear', label: 'Studio Over-Ear' },
    { id: 'in-ear', label: 'Ceramic In-Ear' },
    { id: 'architectural', label: 'Architectural Audio' },
    { id: 'amps-docks', label: 'Amplifiers & Docks' }
  ];

  // Filter products by category and search
  const filteredProducts = products.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  const handleFinishChange = (productId, finish) => {
    setSelectedFinishes((prev) => ({ ...prev, [productId]: finish }));
  };

  const handleAdd = (product) => {
    const currentFinish = selectedFinishes[product.id] || product.finishes[0];
    onAddToCart(product, currentFinish);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1800);
  };

  return (
    <section id="catalog" className="py-20 border-b border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div className="space-y-3">
            <div className="text-[11px] uppercase tracking-[0.25em] text-[#c7a762] font-semibold">
              The Permanent Atelier Collection
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-white font-display tracking-tight">
              Acoustic Instruments & Monitors
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl">
              Precision fabricated in limited allocations. Every piece is individually measured, hand-calibrated, and documented with an archival frequency response certificate.
            </p>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-xs text-neutral-400">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#14161c] border border-white/10 text-xs text-white rounded-md px-2.5 py-1.5 focus:outline-none focus:border-[#c7a762]"
            >
              <option value="featured">Featured Allocation</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Acoustic Rating</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-white text-black shadow-md'
                  : 'bg-[#14161c] text-neutral-300 hover:text-white border border-white/[0.08] hover:border-white/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {sortedProducts.length === 0 ? (
          <div className="py-20 text-center bg-[#121418] rounded-xl border border-white/[0.06]">
            <p className="text-neutral-400 text-sm">No acoustic systems matched your filter query.</p>
            <button
              onClick={() => {
                onSelectCategory('all');
              }}
              className="mt-4 text-xs text-[#c7a762] underline underline-offset-4"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedProducts.map((product) => {
              const activeFinish = selectedFinishes[product.id] || product.finishes[0];
              const isWishlisted = wishlist.includes(product.id);
              const priceFormatted = `${currInfo.symbol}${Math.round(product.price * currInfo.rate)}`;
              const origPriceFormatted = product.originalPrice
                ? `${currInfo.symbol}${Math.round(product.originalPrice * currInfo.rate)}`
                : null;
              const isAdded = addedIds[product.id];

              return (
                <div
                  key={product.id}
                  className="atelier-card rounded-2xl overflow-hidden flex flex-col group relative"
                >
                  {/* Top Image Frame */}
                  <div className="relative aspect-[4/3] bg-gradient-to-b from-[#181a20] to-[#121418] p-6 flex items-center justify-center overflow-hidden border-b border-white/[0.06]">
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="text-[10px] tracking-wider uppercase font-semibold text-neutral-200 bg-[#0e1014]/90 border border-white/10 px-2.5 py-1 rounded-full">
                        {product.badge}
                      </span>
                    </div>

                    {/* Wishlist Button */}
                    <button
                      onClick={() => onToggleWishlist(product.id)}
                      className={`absolute top-4 right-4 z-10 p-2 rounded-full backdrop-blur-md transition-all ${
                        isWishlisted
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                          : 'bg-[#0e1014]/80 text-neutral-400 hover:text-white border border-white/10'
                      }`}
                      aria-label="Save to Wishlist"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>

                    {/* Product Image */}
                    <img
                      src={activeFinish.image}
                      alt={product.name}
                      className="w-full h-full object-contain filter drop-shadow-lg group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Quick View Hover Trigger */}
                    <button
                      onClick={() => onOpenQuickView(product)}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0c0d10]/90 backdrop-blur-md border border-white/20 text-white text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 hover:bg-black"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-1 justify-between text-left space-y-4">
                    
                    <div className="space-y-2">
                      {/* Rating & Stock */}
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-[#c7a762]">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span className="font-semibold text-white font-mono-nums">{product.rating}</span>
                          <span className="text-neutral-500">({product.reviewsCount})</span>
                        </div>
                        <div className="text-[11px] text-neutral-400 font-mono-nums">
                          Only {product.stockCount} in batch
                        </div>
                      </div>

                      {/* Title & Tagline */}
                      <div>
                        <h3 className="text-lg font-medium text-white group-hover:text-[#c7a762] transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs text-neutral-400 line-clamp-1 mt-0.5">
                          {product.tagline}
                        </p>
                      </div>

                      <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Bottom Area: Finishes, Price & CTA */}
                    <div className="space-y-4 pt-3 border-t border-white/[0.06]">
                      
                      {/* Color Finish Picker */}
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-neutral-400">
                          {activeFinish.name}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {product.finishes.map((f) => (
                            <button
                              key={f.id}
                              onClick={() => handleFinishChange(product.id, f)}
                              className={`w-4 h-4 rounded-full border transition-all ${
                                activeFinish.id === f.id
                                  ? 'border-[#c7a762] scale-125'
                                  : 'border-white/20 hover:border-white/50'
                              }`}
                              style={{ backgroundColor: f.colorHex }}
                              title={f.name}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Price & Add to Cart button */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-2">
                          <span className="text-base font-semibold text-white font-mono-nums">
                            {priceFormatted}
                          </span>
                          {origPriceFormatted && (
                            <span className="text-xs text-neutral-500 line-through font-mono-nums">
                              {origPriceFormatted}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => handleAdd(product)}
                          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                            isAdded
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-white/[0.07] hover:bg-[#c7a762] hover:text-black text-white border border-white/10'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>Acquire</span>
                            </>
                          )}
                        </button>
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
