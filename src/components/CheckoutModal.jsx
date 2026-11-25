import React, { useState } from 'react';
import { X, CheckCircle, ArrowRight, Printer } from 'lucide-react';
import { CURRENCIES } from '../data/products';

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  orderSummary,
  currency,
  onClearCart
}) {
  if (!isOpen) return null;

  const [step, setStep] = useState('details');
  const [formData, setFormData] = useState({
    firstName: 'Henrik',
    lastName: 'Vestergaard',
    email: 'h.vestergaard@studio.dk',
    address: 'Bredgade 42',
    city: 'Copenhagen',
    country: 'Denmark',
    postalCode: '1260',
    paymentMethod: 'card'
  });
  const [orderId, setOrderId] = useState('');

  const currInfo = CURRENCIES[currency] || CURRENCIES.USD;

  const handleSubmit = (e) => {
    e.preventDefault();
    const generatedId = `AET-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setStep('success');
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        onClick={() => {
          if (step === 'success') onClose();
        }}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      ></div>

      <div className="relative w-full max-w-xl bg-[#161513] border border-[#efe9de]/10 rounded-xl shadow-2xl z-10 overflow-hidden text-left my-8">
        
        {/* Header */}
        <div className="p-5 border-b border-[#efe9de]/[0.08] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-[#efe9de]">
              {step === 'details' ? 'Atelier acquisition' : 'Acquisition confirmed'}
            </h3>
            <p className="text-xs text-[#8a847a]">
              {step === 'details' ? 'Direct dispatch from Copenhagen' : `Reference: ${orderId}`}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#aaa398] hover:text-[#efe9de] rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 'details' ? (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
            
            {/* Order Items Preview */}
            <div className="p-3.5 bg-[#1c1a18] rounded-lg border border-[#efe9de]/[0.06] space-y-1.5">
              <div className="text-xs text-[#8a847a]">
                Selected allocation
              </div>
              <div className="space-y-1 max-h-28 overflow-y-auto pr-1">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-[#aaa398]">
                    <span>{item.quantity}× {item.name} ({item.selectedFinish?.name})</span>
                    <span className="font-mono-nums text-[#efe9de]">
                      {currInfo.symbol}{Math.round(item.price * currInfo.rate * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-[#efe9de]/[0.06] flex justify-between text-xs font-medium text-[#efe9de]">
                <span>Total</span>
                <span className="font-mono-nums">
                  {currInfo.symbol}{orderSummary.total}
                </span>
              </div>
            </div>

            {/* Destination */}
            <div className="space-y-2.5">
              <div className="text-xs text-[#8a847a]">
                1. Delivery destination
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="bg-[#1c1a18] border border-[#efe9de]/10 rounded-lg px-3 py-2 text-xs text-[#efe9de] placeholder-[#8a847a] focus:outline-none focus:border-[#efe9de]/30"
                />
                <input
                  type="text"
                  required
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="bg-[#1c1a18] border border-[#efe9de]/10 rounded-lg px-3 py-2 text-xs text-[#efe9de] placeholder-[#8a847a] focus:outline-none focus:border-[#efe9de]/30"
                />
              </div>

              <input
                type="email"
                required
                placeholder="Email address for dispatch documents"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#1c1a18] border border-[#efe9de]/10 rounded-lg px-3 py-2 text-xs text-[#efe9de] placeholder-[#8a847a] focus:outline-none focus:border-[#efe9de]/30"
              />

              <input
                type="text"
                required
                placeholder="Street address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-[#1c1a18] border border-[#efe9de]/10 rounded-lg px-3 py-2 text-xs text-[#efe9de] placeholder-[#8a847a] focus:outline-none focus:border-[#efe9de]/30"
              />

              <div className="grid grid-cols-3 gap-2.5">
                <input
                  type="text"
                  required
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="bg-[#1c1a18] border border-[#efe9de]/10 rounded-lg px-3 py-2 text-xs text-[#efe9de] placeholder-[#8a847a] focus:outline-none focus:border-[#efe9de]/30"
                />
                <input
                  type="text"
                  required
                  placeholder="Postal code"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="bg-[#1c1a18] border border-[#efe9de]/10 rounded-lg px-3 py-2 text-xs text-[#efe9de] placeholder-[#8a847a] focus:outline-none focus:border-[#efe9de]/30"
                />
                <input
                  type="text"
                  required
                  placeholder="Country"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="bg-[#1c1a18] border border-[#efe9de]/10 rounded-lg px-3 py-2 text-xs text-[#efe9de] placeholder-[#8a847a] focus:outline-none focus:border-[#efe9de]/30"
                />
              </div>
            </div>

            {/* Payment */}
            <div className="space-y-2.5">
              <div className="text-xs text-[#8a847a]">
                2. Settlement method
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'card', label: 'Credit card' },
                  { id: 'apple', label: 'Apple Pay' },
                  { id: 'wire', label: 'Wire transfer' }
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: pm.id })}
                    className={`py-2 px-3 rounded-lg border text-xs text-center transition-colors ${
                      formData.paymentMethod === pm.id
                        ? 'bg-[#262421] text-[#efe9de] border-[#efe9de]/20'
                        : 'bg-[#1c1a18] text-[#8a847a] border-[#efe9de]/[0.06] hover:text-[#efe9de]'
                    }`}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>

              {formData.paymentMethod === 'card' && (
                <div className="space-y-2 p-3 bg-[#1c1a18] rounded-lg border border-[#efe9de]/10">
                  <input
                    type="text"
                    required
                    defaultValue="4532 •••• •••• 8821"
                    className="w-full bg-[#12110f] border border-[#efe9de]/10 rounded px-2.5 py-1.5 text-xs text-[#efe9de] font-mono-nums focus:outline-none focus:border-[#efe9de]/30"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      defaultValue="09/29"
                      className="bg-[#12110f] border border-[#efe9de]/10 rounded px-2.5 py-1.5 text-xs text-[#efe9de] font-mono-nums focus:outline-none focus:border-[#efe9de]/30"
                    />
                    <input
                      type="text"
                      required
                      defaultValue="842"
                      className="bg-[#12110f] border border-[#efe9de]/10 rounded px-2.5 py-1.5 text-xs text-[#efe9de] font-mono-nums focus:outline-none focus:border-[#efe9de]/30"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full btn-primary text-xs font-semibold py-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Authorize acquisition</span>
              <span className="font-mono-nums">({currInfo.symbol}{orderSummary.total})</span>
              <ArrowRight className="w-4 h-4 ml-0.5" />
            </button>

            <div className="text-center text-[11px] text-[#8a847a]">
              Includes 60-day in-home audition privilege and certificate
            </div>

          </form>
        ) : (
          <div className="p-6 space-y-5 text-center">
            <div className="w-12 h-12 rounded-full bg-[#262421] border border-[#efe9de]/10 flex items-center justify-center text-[#efe9de] mx-auto">
              <CheckCircle className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h4 className="text-2xl font-normal text-[#efe9de] font-editorial">
                Acquisition confirmed
              </h4>
              <p className="text-xs text-[#aaa398] max-w-sm mx-auto">
                Thank you, {formData.firstName}. Your instrument has been allocated from Batch 04 and will be calibrated before priority dispatch.
              </p>
            </div>

            {/* Receipt Summary */}
            <div className="bg-[#1c1a18] border border-[#efe9de]/[0.08] rounded-lg p-4 text-left text-xs space-y-2 font-mono-nums">
              <div className="flex justify-between border-b border-[#efe9de]/[0.06] pb-2">
                <span className="text-[#8a847a]">Reference:</span>
                <span className="text-[#efe9de] font-medium">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8a847a]">Destination:</span>
                <span className="text-[#efe9de]">{formData.city}, {formData.country}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8a847a]">Settled total:</span>
                <span className="text-[#efe9de]">{currInfo.symbol}{orderSummary.total}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full btn-secondary text-xs py-2.5 rounded-lg"
            >
              Return to collection
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
