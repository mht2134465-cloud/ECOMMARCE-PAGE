import React from 'react';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';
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
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-xs"></div>

      <div className="relative w-full max-w-lg bg-[#161513] border border-[#efe9de]/10 rounded-xl shadow-2xl z-10 overflow-hidden text-left my-8">
        
        {/* Header */}
        <div className="p-5 border-b border-[#efe9de]/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#aaa398]" />
            <h3 className="text-sm font-medium text-[#efe9de]">
              Saved instruments
            </h3>
            <span className="text-xs text-[#8a847a] font-mono-nums">
              ({wishlistedProducts.length})
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#aaa398] hover:text-[#efe9de] rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="p-5 max-h-[55vh] overflow-y-auto space-y-3">
          {wishlistedProducts.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-xs text-[#efe9de]">No saved instruments</p>
              <p className="text-xs text-[#8a847a]">
                Click the heart on any instrument in our collection to save it for your next audition.
              </p>
            </div>
          ) : (
            wishlistedProducts.map((p) => {
              const formattedPrice = `${currInfo.symbol}${Math.round(p.price * currInfo.rate)}`;
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-3.5 p-3 bg-[#1c1a18] rounded-lg border border-[#efe9de]/[0.06]"
                >
                  <img
                    src={p.finishes[0].image}
                    alt={p.name}
                    className="w-14 h-14 object-contain rounded bg-[#12110f] p-1"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-medium text-[#efe9de] truncate">{p.name}</h4>
                    <p className="text-xs text-[#8a847a] truncate">{p.tagline}</p>
                    <div className="text-xs font-mono-nums text-[#efe9de] mt-1">
                      {formattedPrice}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        onAddToCart(p, p.finishes[0]);
                        onRemoveFromWishlist(p.id);
                      }}
                      className="btn-primary text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>

                    <button
                      onClick={() => onRemoveFromWishlist(p.id)}
                      className="p-1.5 text-[#8a847a] hover:text-[#efe9de] transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}
