import React, { useState } from 'react';
import { Heart, Star, Eye, ShoppingBag, Check, ArrowUpDown } from 'lucide-react';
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
    { id: 'all', label: 'All instruments' },
    { id: 'over-ear', label: 'Studio over-ear' },
    { id: 'in-ear', label: 'Ceramic in-ear' },
    { id: 'architectural', label: 'Architectural audio' },
    { id: 'amps-docks', label: 'Amplifiers & docks' }
  ];

  const filteredProducts = products.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
    }, 1600);
  };

  return (
    <section id="catalog" className="py-20 border-b border-[#efe9de]/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-left">
          <div className="space-y-2">
            <div className="text-xs text-[#8a847a]">
              The collection
            </div>
            <h2 className="text-3xl sm:text-4xl font-normal text-[#efe9de] font-editorial tracking-tight">
              Acoustic instruments and monitors
            </h2>
            <p className="text-xs sm:text-sm text-[#aaa398] max-w-lg">
              Fabricated in limited numbered runs. Each instrument is individually measured, matched, and accompanied by an archival calibration sheet.
            </p>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#8a847a]" />
            <span className="text-xs text-[#8a847a]">Sort</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#1c1a18] border border-[#efe9de]/10 text-xs text-[#efe9de] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#efe9de]/30"
            >
              <option value="featured">Featured allocation</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-normal whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#262421] text-[#efe9de] border border-[#efe9de]/15'
                  : 'bg-transparent text-[#aaa398] hover:text-[#efe9de] border border-transparent'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {sortedProducts.length === 0 ? (
          <div className="py-20 text-center bg-[#1c1a18] rounded-xl border border-[#efe9de]/[0.08]">
            <p className="text-xs text-[#aaa398]">No instruments matched your filter criteria.</p>
            <button
              onClick={() => onSelectCategory('all')}
              className="mt-3 text-xs text-[#efe9de] underline underline-offset-4"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((product) => {
              const activeFinish = selectedFinishes[product.id] || product.finishes[0];
              const isWishlisted = wishlist.includes(product.id);
              const priceFormatted = `${currInfo.symbol}${Math.round(product.price * currInfo.rate)}`;
              const isAdded = addedIds[product.id];

              return (
                <div
                  key={product.id}
                  className="atelier-card flex flex-col group relative overflow-hidden"
                >
                  {/* Top Image Frame */}
                  <div className="relative aspect-[4/3] bg-[#12110f] p-6 flex items-center justify-center border-b border-[#efe9de]/[0.06]">
                    
                    {/* Badge */}
                    <div className="absolute top-3.5 left-3.5 z-10">
                      <span className="text-[11px] text-[#aaa398] bg-[#1c1a18]/90 border border-[#efe9de]/10 px-2 py-0.5 rounded font-mono-nums">
                        {product.badge}
                      </span>
                    </div>

                    {/* Wishlist Button */}
                    <button
                      onClick={() => onToggleWishlist(product.id)}
                      className={`absolute top-3.5 right-3.5 z-10 p-1.5 rounded-md transition-colors ${
                        isWishlisted
                          ? 'bg-[#1c1a18] text-[#c59b4b] border border-[#efe9de]/20'
                          : 'bg-[#1c1a18]/70 text-[#8a847a] hover:text-[#efe9de] border border-[#efe9de]/10'
                      }`}
                      aria-label="Save to wishlist"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>

                    {/* Product Image */}
                    <img
                      src={activeFinish.image}
                      alt={product.name}
                      className="w-full h-full object-contain filter drop-shadow-sm"
                    />

                    {/* Quick View Hover Trigger */}
                    <button
                      onClick={() => onOpenQuickView(product)}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-[#161513]/90 border border-[#efe9de]/15 text-[#efe9de] text-xs px-3 py-1 rounded-md flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick view</span>
                    </button>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex flex-col flex-1 justify-between text-left space-y-4">
                    
                    <div className="space-y-1.5">
                      {/* Rating & Stock */}
                      <div className="flex items-center justify-between text-xs text-[#8a847a]">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-[#c59b4b] fill-current" />
                          <span className="font-mono-nums text-[#efe9de]">{product.rating}</span>
                          <span>({product.reviewsCount})</span>
                        </div>
                        <div className="font-mono-nums">
                          {product.stockCount} units remaining
                        </div>
                      </div>

                      {/* Title & Tagline */}
                      <div>
                        <h3 className="text-base font-medium text-[#efe9de]">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#8a847a] line-clamp-1">
                          {product.tagline}
                        </p>
                      </div>

                      <p className="text-xs text-[#aaa398] line-clamp-2 leading-relaxed pt-1">
                        {product.description}
                      </p>
                    </div>

                    {/* Bottom Area: Finishes, Price & CTA */}
                    <div className="space-y-3 pt-3 border-t border-[#efe9de]/[0.06]">
                      
                      {/* Color Finish Picker */}
                      <div className="flex items-center justify-between text-xs text-[#8a847a]">
                        <span>{activeFinish.name}</span>
                        <div className="flex items-center gap-1.5">
                          {product.finishes.map((f) => (
                            <button
                              key={f.id}
                              onClick={() => handleFinishChange(product.id, f)}
                              className={`w-3.5 h-3.5 rounded-full border transition-[border-color] ${
                                activeFinish.id === f.id
                                  ? 'border-[#efe9de]'
                                  : 'border-[#efe9de]/20 hover:border-[#efe9de]/40'
                              }`}
                              style={{ backgroundColor: f.colorHex }}
                              title={f.name}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Price & Add to Bag */}
                      <div className="flex items-center justify-between gap-3 pt-1">
                        <div className="text-sm font-semibold text-[#efe9de] font-mono-nums">
                          {priceFormatted}
                        </div>

                        <button
                          onClick={() => handleAdd(product)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                            isAdded
                              ? 'bg-[#262421] text-[#efe9de] border border-[#efe9de]/20'
                              : 'btn-primary'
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
