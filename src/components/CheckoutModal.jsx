import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, CreditCard, Lock, ArrowRight, Printer } from 'lucide-react';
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

  const [step, setStep] = useState('details'); // 'details' | 'success'
  const [formData, setFormData] = useState({
    firstName: 'Henrik',
    lastName: 'Vestergaard',
    email: 'h.vestergaard@studio.dk',
    address: 'Bredgade 42, 3. th',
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

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={() => {
          if (step === 'success') onClose();
        }}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-[#111318] border border-white/10 rounded-2xl shadow-2xl z-10 overflow-hidden text-left my-8">
        
        {/* Header */}
        <div className="p-6 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#c7a762]/10 border border-[#c7a762]/30 flex items-center justify-center text-[#c7a762]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-medium text-white tracking-wide">
                {step === 'details' ? 'Atelier Secure Acquisition' : 'Acquisition Confirmed'}
              </h3>
              <p className="text-[11px] text-neutral-400">
                {step === 'details' ? 'End-to-end 256-bit encrypted checkout' : `Order Reference: ${orderId}`}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-white/[0.05]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'details' ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            
            {/* Order Items Preview */}
            <div className="p-4 bg-[#161820] rounded-xl border border-white/[0.05] space-y-2">
              <div className="text-[11px] font-mono text-[#c7a762] uppercase tracking-wider">
                Instruments in Allocation:
              </div>
              <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-neutral-300">
                    <span>{item.quantity}x {item.name} ({item.selectedFinish?.name})</span>
                    <span className="font-mono-nums text-white">
                      {currInfo.symbol}{Math.round(item.price * currInfo.rate * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-white/[0.06] flex justify-between text-xs font-semibold text-white">
                <span>Total Due</span>
                <span className="text-[#c7a762] font-mono-nums text-sm">
                  {currInfo.symbol}{orderSummary.total}
                </span>
              </div>
            </div>

            {/* Delivery Contact Information */}
            <div className="space-y-3">
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                1. Delivery Destination
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="bg-[#171a22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c7a762]"
                />
                <input
                  type="text"
                  required
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="bg-[#171a22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c7a762]"
                />
              </div>

              <input
                type="email"
                required
                placeholder="Email address for tracking & certificates"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#171a22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c7a762]"
              />

              <input
                type="text"
                required
                placeholder="Street address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-[#171a22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c7a762]"
              />

              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="bg-[#171a22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c7a762]"
                />
                <input
                  type="text"
                  required
                  placeholder="Postal Code"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="bg-[#171a22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c7a762]"
                />
                <input
                  type="text"
                  required
                  placeholder="Country"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="bg-[#171a22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c7a762]"
                />
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                2. Settlement Method
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'card', label: 'Credit Card' },
                  { id: 'apple', label: 'Apple Pay' },
                  { id: 'wire', label: 'Bank Wire' }
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: pm.id })}
                    className={`py-2 px-3 rounded-lg border text-xs font-medium text-center transition-all ${
                      formData.paymentMethod === pm.id
                        ? 'bg-white text-black border-white shadow-sm'
                        : 'bg-[#151720] text-neutral-400 border-white/10 hover:text-white'
                    }`}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>

              {formData.paymentMethod === 'card' && (
                <div className="space-y-2 p-3 bg-[#151720] rounded-lg border border-white/10">
                  <input
                    type="text"
                    required
                    defaultValue="4532 •••• •••• 8821"
                    placeholder="Card Number"
                    className="w-full bg-[#101217] border border-white/10 rounded px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-[#c7a762]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      defaultValue="09/29"
                      placeholder="MM/YY"
                      className="bg-[#101217] border border-white/10 rounded px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-[#c7a762]"
                    />
                    <input
                      type="text"
                      required
                      defaultValue="842"
                      placeholder="CVC"
                      className="bg-[#101217] border border-white/10 rounded px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-[#c7a762]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              className="w-full bg-[#c7a762] hover:bg-[#d8b874] text-black font-semibold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer"
            >
              <span>Confirm & Authorize Acquisition</span>
              <span className="font-mono-nums font-bold">({currInfo.symbol}{orderSummary.total})</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center text-[10px] text-neutral-500">
              Includes 60-day in-home audition privilege, 5-year warranty certificate & verified calibration sheet.
            </div>

          </form>
        ) : (
          /* Order Confirmation View */
          <div className="p-8 space-y-6 text-center">
            
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-light text-white font-display">
                Acquisition Authorized
              </h4>
              <p className="text-xs text-neutral-300 max-w-md mx-auto">
                Thank you, {formData.firstName}. Your instrument has been allocated from Batch 04 and will be calibrated in Copenhagen before priority dispatch.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-[#161820] border border-white/[0.08] rounded-xl p-5 text-left text-xs space-y-3 font-mono">
              <div className="flex justify-between border-b border-white/[0.06] pb-2">
                <span className="text-neutral-400">Order Reference:</span>
                <span className="text-[#c7a762] font-bold">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Destination:</span>
                <span className="text-white">{formData.city}, {formData.country}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Recipient Email:</span>
                <span className="text-white">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Dispatch Method:</span>
                <span className="text-white">DHL Express Priority Air</span>
              </div>
              <div className="flex justify-between border-t border-white/[0.06] pt-2 font-semibold">
                <span className="text-neutral-400">Settled Amount:</span>
                <span className="text-emerald-400">{currInfo.symbol}{orderSummary.total}</span>
              </div>
            </div>

            {/* Print & Return Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handlePrint}
                className="flex-1 flex items-center justify-center gap-2 bg-[#1b1e28] hover:bg-[#232734] text-white text-xs py-3 rounded-lg border border-white/10 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Archival Receipt</span>
              </button>
              
              <button
                onClick={onClose}
                className="flex-1 bg-white hover:bg-neutral-200 text-black font-semibold text-xs py-3 rounded-lg transition-colors"
              >
                Return to Atelier Collection
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
