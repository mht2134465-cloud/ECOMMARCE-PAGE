import React from 'react';
import { X, Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { CURRENCIES } from '../data/products';

export default function WishlistModal({
  isOpen,
  onClose,
  wishlistIds,
  products,
  onRemoveFromWishlist,
  onAddToCart,
  currency
}) {
  if (!isOpen) return null;

  const currInfo = CURRENCIES[currency] || CURRENCIES.USD;
  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/80 backdrop-blur-md"></div>

      {/* Modal Dialog */}
      <div className="relative w-full max-w-xl bg-[#121419] border border-white/10 rounded-2xl shadow-2xl z-10 overflow-hidden text-left my-8">
        
        {/* Header */}
        <div className="p-6 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-rose-400 fill-current" />
            <h3 className="text-base font-medium text-white tracking-wide">
              Saved Atelier Instruments
            </h3>
            <span className="text-xs bg-white/10 text-neutral-300 px-2 py-0.5 rounded-full font-mono-nums">
              {wishlistedProducts.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-white/[0.05]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          {wishlistedProducts.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm text-neutral-300 font-medium">No saved instruments</p>
              <p className="text-xs text-neutral-500">
                Click the heart on any instrument in our catalog to save it for future auditions.
              </p>
            </div>
          ) : (
            wishlistedProducts.map((p) => {
              const formattedPrice = `${currInfo.symbol}${Math.round(p.price * currInfo.rate)}`;
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-4 p-3 bg-[#161821] rounded-xl border border-white/[0.05]"
                >
                  <img
                    src={p.finishes[0].image}
                    alt={p.name}
                    className="w-16 h-16 object-contain rounded-lg bg-[#0d0e12] p-1"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-white truncate">{p.name}</h4>
                    <p className="text-[11px] text-neutral-400 truncate">{p.tagline}</p>
                    <div className="text-xs font-semibold text-[#c7a762] font-mono-nums mt-1">
                      {formattedPrice}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        onAddToCart(p, p.finishes[0]);
                        onRemoveFromWishlist(p.id);
                      }}
                      className="flex items-center gap-1.5 bg-[#c7a762] hover:bg-[#d8b874] text-black text-xs font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                      title="Move to bag"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Add to Bag</span>
                    </button>

                    <button
                      onClick={() => onRemoveFromWishlist(p.id)}
                      className="p-1.5 text-neutral-400 hover:text-rose-400 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0d0e12] border-t border-white/[0.08] text-center">
          <button
            onClick={onClose}
            className="text-xs text-neutral-400 hover:text-white transition-colors"
          >
            Close Saved Instruments
          </button>
        </div>

      </div>
    </div>
  );
}
