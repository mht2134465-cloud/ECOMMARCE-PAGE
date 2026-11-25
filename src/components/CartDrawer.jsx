import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, Truck } from 'lucide-react';
import { CURRENCIES } from '../data/products';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  currency,
  onCheckout
}) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState(null);

  if (!isOpen) return null;

  const currInfo = CURRENCIES[currency] || CURRENCIES.USD;
  const freeShippingThresholdUSD = 350;
  const freeShippingThreshold = Math.round(freeShippingThresholdUSD * currInfo.rate);

  // Subtotal in active currency
  const subtotal = cart.reduce((sum, item) => sum + (item.price * currInfo.rate * item.quantity), 0);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const discountAmount = (subtotal * discountPercent) / 100;
  const shippingCost = subtotal >= freeShippingThreshold || cart.length === 0 ? 0 : Math.round(25 * currInfo.rate);
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const applyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'ATELIER10' || code === 'SOUND10') {
      setDiscountPercent(10);
      setPromoMessage({ success: true, text: '10% Atelier patron privilege applied.' });
    } else if (code === 'VIP15') {
      setDiscountPercent(15);
      setPromoMessage({ success: true, text: '15% Studio engineer privilege applied.' });
    } else {
      setPromoMessage({ success: false, text: 'Invalid code. Try "ATELIER10" for 10% off.' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      ></div>

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-[#101217] border-l border-white/[0.08] shadow-2xl flex flex-col h-full z-10 text-left">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-medium text-white tracking-wide">
              Atelier Bag
            </span>
            <span className="text-xs bg-white/10 text-neutral-300 px-2 py-0.5 rounded-full font-mono-nums">
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors"
            aria-label="Close Bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-[#14171f] px-5 py-3 border-b border-white/[0.06] text-xs">
          <div className="flex items-center justify-between text-neutral-300 mb-1.5">
            <div className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#c7a762]" />
              <span>
                {remainingForFreeShipping === 0
                  ? 'Eligible for complimentary worldwide air freight'
                  : `Add ${currInfo.symbol}${Math.round(remainingForFreeShipping)} for free express air freight`}
              </span>
            </div>
            <span className="font-mono-nums font-semibold text-white">{freeShippingPercent}%</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#c7a762] h-full transition-all duration-300"
              style={{ width: `${freeShippingPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-500">
                <Truck className="w-5 h-5" />
              </div>
              <p className="text-sm text-neutral-300 font-medium">Your Atelier bag is empty</p>
              <p className="text-xs text-neutral-500 max-w-xs">
                Explore our reference monitors and architectural sound instruments to begin your audition.
              </p>
              <button
                onClick={onClose}
                className="mt-3 text-xs bg-white text-black font-semibold px-4 py-2 rounded-lg hover:bg-neutral-200 transition-colors"
              >
                Explore Instruments
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const itemTotal = Math.round(item.price * currInfo.rate * item.quantity);
              return (
                <div
                  key={`${item.id}-${item.selectedFinish?.id || 'default'}`}
                  className="flex gap-4 p-3 bg-[#151720] rounded-xl border border-white/[0.05]"
                >
                  <img
                    src={item.selectedFinish?.image || item.finishes[0].image}
                    alt={item.name}
                    className="w-16 h-16 object-contain rounded-lg bg-[#0b0c0e] p-1 border border-white/[0.04]"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-semibold text-white">{item.name}</h4>
                        <div className="text-[11px] text-[#c7a762] flex items-center gap-1.5 mt-0.5">
                          <span
                            className="w-2 h-2 rounded-full border border-white/20"
                            style={{ backgroundColor: item.selectedFinish?.colorHex }}
                          ></span>
                          <span>{item.selectedFinish?.name}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id, item.selectedFinish?.id)}
                        className="text-neutral-500 hover:text-rose-400 p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-[#0d0e12] border border-white/10 rounded-md px-2 py-0.5">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.selectedFinish?.id, -1)}
                          className="text-neutral-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs text-white font-mono-nums min-w-3 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.selectedFinish?.id, 1)}
                          className="text-neutral-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-xs font-semibold text-white font-mono-nums">
                        {currInfo.symbol}{itemTotal}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Drawer Footer & Checkout */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-white/[0.08] bg-[#0d0e12] space-y-4">
            
            {/* Promo Code Input */}
            <form onSubmit={applyPromo} className="space-y-1">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Privilege code (try ATELIER10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-[#161820] border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c7a762]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1.5 rounded-lg font-medium transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoMessage && (
                <p className={`text-[11px] ${promoMessage.success ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {promoMessage.text}
                </p>
              )}
            </form>

            {/* Calculations Breakdown */}
            <div className="space-y-2 text-xs text-neutral-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white font-mono-nums">{currInfo.symbol}{Math.round(subtotal)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Privilege Savings ({discountPercent}%)</span>
                  <span className="font-mono-nums">-{currInfo.symbol}{Math.round(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Global Express Air Freight</span>
                <span className="text-white font-mono-nums">
                  {shippingCost === 0 ? 'Complimentary' : `${currInfo.symbol}${shippingCost}`}
                </span>
              </div>
              <div className="pt-2 border-t border-white/[0.06] flex justify-between text-sm font-semibold text-white">
                <span>Estimated Total</span>
                <span className="font-mono-nums text-base text-[#c7a762]">{currInfo.symbol}{Math.round(finalTotal)}</span>
              </div>
            </div>

            {/* Checkout Trigger */}
            <button
              onClick={() => {
                onCheckout({
                  subtotal: Math.round(subtotal),
                  discount: Math.round(discountAmount),
                  shipping: shippingCost,
                  total: Math.round(finalTotal)
                });
              }}
              className="w-full bg-[#c7a762] hover:bg-[#d6b772] text-black font-semibold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <span>Proceed to Secure Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-500">
              <ShieldCheck className="w-3.5 h-3.5 text-[#c7a762]" />
              <span>256-Bit Encrypted • 60-Day Studio Guarantee</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
