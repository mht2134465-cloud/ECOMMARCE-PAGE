import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, Tag, Truck } from 'lucide-react';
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
      setPromoMessage({ success: true, text: '10% privilege applied' });
    } else {
      setPromoMessage({ success: false, text: 'Invalid code (try ATELIER10)' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      ></div>

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-[#161513] border-l border-[#efe9de]/[0.08] shadow-2xl flex flex-col h-full z-10 text-left">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#efe9de]/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-[#efe9de]">
              Atelier bag
            </span>
            <span className="text-xs text-[#8a847a] font-mono-nums">
              ({cart.reduce((s, i) => s + i.quantity, 0)})
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#aaa398] hover:text-[#efe9de] rounded transition-colors"
            aria-label="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-[#12110f] px-5 py-3 border-b border-[#efe9de]/[0.06] text-xs">
          <div className="flex items-center justify-between text-[#aaa398] mb-1.5">
            <div className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#aaa398]" />
              <span>
                {remainingForFreeShipping === 0
                  ? 'Eligible for complimentary global air freight'
                  : `Add ${currInfo.symbol}${Math.round(remainingForFreeShipping)} for free express air freight`}
              </span>
            </div>
            <span className="font-mono-nums text-[#efe9de]">{freeShippingPercent}%</span>
          </div>
          <div className="w-full bg-[#262421] h-1 rounded-full overflow-hidden">
            <div
              className="bg-[#efe9de] h-full transition-[width] duration-300"
              style={{ width: `${freeShippingPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <p className="text-sm text-[#efe9de] font-medium">Your bag is empty</p>
              <p className="text-xs text-[#8a847a] max-w-xs">
                Explore our collection of planar monitors and architectural audio instruments.
              </p>
              <button
                onClick={onClose}
                className="mt-2 text-xs btn-secondary px-4 py-2 rounded-lg"
              >
                Browse collection
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const itemTotal = Math.round(item.price * currInfo.rate * item.quantity);
              return (
                <div
                  key={`${item.id}-${item.selectedFinish?.id || 'default'}`}
                  className="flex gap-3.5 p-3.5 bg-[#1c1a18] rounded-xl border border-[#efe9de]/[0.06]"
                >
                  <img
                    src={item.selectedFinish?.image || item.finishes[0].image}
                    alt={item.name}
                    className="w-14 h-14 object-contain rounded bg-[#12110f] p-1 border border-[#efe9de]/[0.04]"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-medium text-[#efe9de]">{item.name}</h4>
                        <div className="text-[11px] text-[#8a847a] mt-0.5">
                          {item.selectedFinish?.name}
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id, item.selectedFinish?.id)}
                        className="text-[#8a847a] hover:text-[#efe9de] p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-[#262421] border border-[#efe9de]/10 rounded-md px-2 py-0.5">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.selectedFinish?.id, -1)}
                          className="text-[#aaa398] hover:text-[#efe9de]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs text-[#efe9de] font-mono-nums min-w-3 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.selectedFinish?.id, 1)}
                          className="text-[#aaa398] hover:text-[#efe9de]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-xs font-medium text-[#efe9de] font-mono-nums">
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
          <div className="p-5 border-t border-[#efe9de]/[0.08] bg-[#12110f] space-y-4">
            
            {/* Promo Code Input */}
            <form onSubmit={applyPromo} className="space-y-1">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#8a847a] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Privilege code (ATELIER10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-[#1c1a18] border border-[#efe9de]/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#efe9de] placeholder-[#8a847a] focus:outline-none focus:border-[#efe9de]/30"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-secondary text-xs px-3 py-1.5 rounded-lg"
                >
                  Apply
                </button>
              </div>
              {promoMessage && (
                <p className={`text-[11px] ${promoMessage.success ? 'text-[#c59b4b]' : 'text-rose-400'}`}>
                  {promoMessage.text}
                </p>
              )}
            </form>

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-[#8a847a]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#efe9de] font-mono-nums">{currInfo.symbol}{Math.round(subtotal)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-[#c59b4b]">
                  <span>Privilege ({discountPercent}%)</span>
                  <span className="font-mono-nums">-{currInfo.symbol}{Math.round(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Air freight</span>
                <span className="text-[#efe9de] font-mono-nums">
                  {shippingCost === 0 ? 'Complimentary' : `${currInfo.symbol}${shippingCost}`}
                </span>
              </div>
              <div className="pt-2 border-t border-[#efe9de]/[0.06] flex justify-between text-sm font-medium text-[#efe9de]">
                <span>Total</span>
                <span className="font-mono-nums">{currInfo.symbol}{Math.round(finalTotal)}</span>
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
              className="w-full btn-primary text-xs font-semibold py-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to checkout</span>
              <ArrowRight className="w-4 h-4 ml-0.5" />
            </button>

            <div className="text-center text-[11px] text-[#8a847a]">
              60-day in-home audition privilege included
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
