import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/products';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-[#161513] border-b border-[#efe9de]/[0.08]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        
        <div className="text-left space-y-2 mb-10">
          <div className="text-xs text-[#8a847a]">
            Customer guidance
          </div>
          <h2 className="text-3xl font-normal text-[#efe9de] font-editorial">
            Frequently asked questions
          </h2>
          <p className="text-xs sm:text-sm text-[#aaa398]">
            Terms regarding international delivery, trial periods, and service.
          </p>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#1c1a18] border border-[#efe9de]/[0.08] rounded-lg overflow-hidden transition-colors"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full px-5 py-3.5 flex items-center justify-between text-left gap-4 hover:bg-[#262421]/50 transition-colors"
              >
                <span className="text-xs font-medium text-[#efe9de]">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#8a847a] transition-transform duration-150 shrink-0 ${
                    openIndex === idx ? 'rotate-180 text-[#efe9de]' : ''
                  }`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-5 pb-4 pt-1 text-xs text-[#aaa398] leading-relaxed border-t border-[#efe9de]/[0.04]">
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
