import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/products';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-[#0e1014] border-b border-white/[0.08]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        
        <div className="text-center space-y-3 mb-12">
          <div className="text-[11px] uppercase tracking-[0.25em] text-[#c7a762] font-semibold">
            Transparency & Support
          </div>
          <h2 className="text-3xl font-light text-white font-display">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-neutral-400">
            Clear terms regarding our global delivery, studio trial, and craftsmanship guarantee.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#14161d] border border-white/[0.08] rounded-xl overflow-hidden transition-all"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full px-6 py-4 flex items-center justify-between text-left gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-sm font-medium text-white">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-400 transition-transform duration-200 shrink-0 ${
                    openIndex === idx ? 'rotate-180 text-[#c7a762]' : ''
                  }`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-6 pb-5 pt-1 text-xs text-neutral-300 leading-relaxed border-t border-white/[0.04]">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
