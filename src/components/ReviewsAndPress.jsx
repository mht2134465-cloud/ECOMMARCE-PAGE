import React, { useState } from 'react';
import { Star, CheckCircle, Quote, ThumbsUp } from 'lucide-react';
import { REVIEWS, PRESS_QUOTES } from '../data/products';

export default function ReviewsAndPress() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredReviews = activeFilter === 'all'
    ? REVIEWS
    : REVIEWS.filter((r) => r.rating === Number(activeFilter));

  return (
    <section id="reviews" className="py-24 bg-[#0a0b0e] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Press Quotes Bar */}
        <div className="mb-20 pb-16 border-b border-white/[0.08]">
          <div className="text-center mb-10 text-[11px] uppercase tracking-[0.25em] text-[#c7a762] font-semibold">
            Critical Accolades & Industry Recognition
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {PRESS_QUOTES.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#121418] border border-white/[0.06] p-6 rounded-xl flex flex-col justify-between space-y-4"
              >
                <p className="text-xs text-neutral-300 italic leading-relaxed">
                  "{item.quote}"
                </p>
                <div className="pt-3 border-t border-white/[0.06] text-xs font-semibold tracking-widest text-[#c7a762] font-display uppercase">
                  {item.publication}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Reviews Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div className="space-y-3">
            <div className="text-[11px] uppercase tracking-[0.25em] text-[#c7a762] font-semibold">
              Verified Client Impressions
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-white font-display">
              Loved by Engineers & Connoisseurs
            </h2>
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <div className="flex text-[#c7a762]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-white font-mono-nums">4.94 out of 5.0</span>
              <span className="text-neutral-500">•</span>
              <span>Based on 412 verified atelier auditions</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 text-xs rounded-full border transition-all ${
                activeFilter === 'all'
                  ? 'bg-white text-black border-white'
                  : 'bg-[#14161c] text-neutral-400 border-white/10 hover:text-white'
              }`}
            >
              All Impressions
            </button>
            <button
              onClick={() => setActiveFilter('5')}
              className={`px-3 py-1.5 text-xs rounded-full border transition-all ${
                activeFilter === '5'
                  ? 'bg-white text-black border-white'
                  : 'bg-[#14161c] text-neutral-400 border-white/10 hover:text-white'
              }`}
            >
              5-Star Only
            </button>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#121419] border border-white/[0.07] rounded-xl p-6 flex flex-col justify-between space-y-4 hover:border-white/20 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-[#c7a762]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-neutral-500 font-mono-nums">{rev.date}</span>
                </div>

                <h4 className="text-sm font-medium text-white leading-snug">
                  "{rev.title}"
                </h4>

                <p className="text-xs text-neutral-300 leading-relaxed">
                  {rev.content}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{rev.author}</span>
                  {rev.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
                      <CheckCircle className="w-3 h-3" />
                      <span>Verified Audition</span>
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-neutral-400">
                  {rev.role} • {rev.location}
                </div>
                <div className="text-[10px] text-[#c7a762] font-mono mt-1">
                  Verified Instrument: {rev.productName}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
