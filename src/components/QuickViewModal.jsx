import React, { useState } from 'react';
import { X, Check, Star, ShieldCheck, Truck, RotateCcw, ShoppingBag } from 'lucide-react';
import { CURRENCIES } from '../data/products';

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  currency
}) {
  if (!isOpen || !product) return null;

  const [activeFinishIndex, setActiveFinishIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const currInfo = CURRENCIES[currency] || CURRENCIES.USD;
  const currentFinish = product.finishes[activeFinishIndex];
  const formattedPrice = `${currInfo.symbol}${Math.round(product.price * currInfo.rate * quantity)}`;

  const handleAdd = () => {
    onAddToCart(product, currentFinish, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      ></div>

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl bg-[#121419] border border-white/10 rounded-2xl shadow-2xl z-10 overflow-hidden text-left my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#0b0c0e]/80 text-neutral-400 hover:text-white border border-white/10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image & Finishes View */}
          <div className="p-8 bg-[#161820] flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-white/[0.08]">
            <div className="w-full flex justify-between items-center text-[11px] text-neutral-400 font-mono">
              <span className="uppercase text-[#c7a762]">{product.badge}</span>
              <span>Stock: {product.stockCount} units</span>
            </div>

            <div className="my-6 aspect-square w-full max-w-xs flex items-center justify-center">
              <img
                src={currentFinish.image}
                alt={product.name}
                className="w-full h-full object-contain filter drop-shadow-2xl"
              />
            </div>

            {/* Finish Selector */}
            <div className="w-full space-y-2">
              <div className="flex justify-between text-xs text-neutral-400">
                <span>Selected Finish:</span>
                <span className="text-white font-medium">{currentFinish.name}</span>
              </div>
              <div className="flex gap-2">
                {product.finishes.map((f, i) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveFinishIndex(i)}
                    className={`flex-1 py-1.5 px-2 rounded-lg border text-[11px] flex items-center justify-center gap-1.5 transition-all ${
                      activeFinishIndex === i
                        ? 'border-[#c7a762] bg-[#c7a762]/10 text-white'
                        : 'border-white/10 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: f.colorHex }}
                    ></span>
                    <span className="truncate">{f.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Details & Specs Sheet */}
          <div className="p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-1 text-[#c7a762] text-xs mb-1">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-semibold text-white font-mono-nums">{product.rating}</span>
                  <span className="text-neutral-500">({product.reviewsCount} reviews)</span>
                </div>
                <h3 className="text-2xl font-light text-white font-display">
                  {product.name}
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  {product.tagline}
                </p>
              </div>

              <div className="text-lg font-semibold text-white font-mono-nums">
                {formattedPrice}
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed">
                {product.description}
              </p>

              {/* Technical Spec Grid */}
              <div className="pt-3 border-t border-white/[0.08] space-y-2">
                <div className="text-[11px] uppercase tracking-wider text-[#c7a762] font-semibold">
                  Acoustic Engineering Parameters
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(product.specs).slice(0, 4).map(([key, val]) => (
                    <div key={key} className="bg-[#171a22] p-2 rounded border border-white/[0.04]">
                      <div className="text-[10px] text-neutral-500 uppercase font-mono">{key}</div>
                      <div className="text-neutral-200 font-medium truncate mt-0.5">{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions & Quantity */}
            <div className="space-y-4 pt-4 border-t border-white/[0.08]">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-white/10 rounded-lg bg-[#0e1014] px-3 py-2 text-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-neutral-400 hover:text-white px-1.5"
                  >
                    -
                  </button>
                  <span className="mx-2 text-white font-mono-nums">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-neutral-400 hover:text-white px-1.5"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    added
                      ? 'bg-emerald-500 text-black'
                      : 'bg-[#c7a762] hover:bg-[#d8b874] text-black shadow-lg shadow-[#c7a762]/10'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Acquire Instrument</span>
                    </>
                  )}
                </button>
              </div>

              {/* Guarantees */}
              <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-2">
                <span className="flex items-center gap-1">
                  <Truck className="w-3 h-3 text-[#c7a762]" /> Global Priority
                </span>
                <span className="flex items-center gap-1">
                  <RotateCcw className="w-3 h-3 text-[#c7a762]" /> 60-Day Trial
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#c7a762]" /> 5-Yr Warranty
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
