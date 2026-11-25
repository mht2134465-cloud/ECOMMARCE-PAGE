import React, { useState } from 'react';
import { X, Check, Star, ShoppingBag } from 'lucide-react';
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
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"></div>

      <div className="relative w-full max-w-2xl bg-[#161513] border border-[#efe9de]/10 rounded-xl shadow-2xl z-10 overflow-hidden text-left my-8">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-1.5 rounded-md bg-[#1c1a18] text-[#aaa398] hover:text-[#efe9de] border border-[#efe9de]/10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image & Finish */}
          <div className="p-6 bg-[#12110f] flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-[#efe9de]/[0.08]">
            <div className="w-full flex justify-between items-center text-xs text-[#8a847a] font-mono-nums">
              <span>{product.badge}</span>
              <span>{product.stockCount} units</span>
            </div>

            <div className="my-6 aspect-square w-full max-w-xs flex items-center justify-center">
              <img
                src={currentFinish.image}
                alt={product.name}
                className="w-full h-full object-contain filter drop-shadow-sm"
              />
            </div>

            {/* Finish Selector */}
            <div className="w-full space-y-1.5">
              <div className="flex justify-between text-xs text-[#8a847a]">
                <span>Finish</span>
                <span className="text-[#efe9de]">{currentFinish.name}</span>
              </div>
              <div className="flex gap-2">
                {product.finishes.map((f, i) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveFinishIndex(i)}
                    className={`flex-1 py-1.5 px-2 rounded-lg border text-xs flex items-center justify-center gap-1.5 transition-colors ${
                      activeFinishIndex === i
                        ? 'border-[#efe9de] bg-[#262421] text-[#efe9de]'
                        : 'border-[#efe9de]/10 text-[#aaa398] hover:text-[#efe9de]'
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

          {/* Details & Specs */}
          <div className="p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div>
                <div className="flex items-center gap-1 text-xs text-[#8a847a] mb-1">
                  <Star className="w-3 h-3 text-[#c59b4b] fill-current" />
                  <span className="font-mono-nums text-[#efe9de]">{product.rating}</span>
                  <span>({product.reviewsCount} reviews)</span>
                </div>
                <h3 className="text-xl font-normal text-[#efe9de] font-editorial">
                  {product.name}
                </h3>
                <p className="text-xs text-[#8a847a] mt-0.5">
                  {product.tagline}
                </p>
              </div>

              <div className="text-base font-semibold text-[#efe9de] font-mono-nums">
                {formattedPrice}
              </div>

              <p className="text-xs text-[#aaa398] leading-relaxed">
                {product.description}
              </p>

              {/* Technical Spec Grid */}
              <div className="pt-3 border-t border-[#efe9de]/[0.08] space-y-2">
                <div className="text-xs text-[#8a847a]">
                  Engineering parameters
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(product.specs).slice(0, 4).map(([key, val]) => (
                    <div key={key} className="bg-[#1c1a18] p-2 rounded-lg border border-[#efe9de]/[0.06]">
                      <div className="text-[10px] text-[#8a847a] capitalize">{key}</div>
                      <div className="text-[#efe9de] font-mono-nums truncate mt-0.5">{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-3 border-t border-[#efe9de]/[0.08]">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#efe9de]/10 rounded-lg bg-[#1c1a18] px-2.5 py-1.5 text-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-[#aaa398] hover:text-[#efe9de] px-1"
                  >
                    -
                  </button>
                  <span className="mx-2 text-[#efe9de] font-mono-nums">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-[#aaa398] hover:text-[#efe9de] px-1"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    added ? 'bg-[#262421] text-[#efe9de]' : 'btn-primary'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added to bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Acquire instrument</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-center text-[11px] text-[#8a847a]">
                Global priority delivery • 60-day home audition
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
