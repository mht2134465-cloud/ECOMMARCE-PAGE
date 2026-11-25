import React, { useState } from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { REVIEWS, PRESS_QUOTES } from '../data/products';

export default function ReviewsAndPress() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredReviews = activeFilter === 'all'
    ? REVIEWS
    : REVIEWS.filter((r) => r.rating === Number(activeFilter));

  return (
    <section id="reviews" className="py-24 bg-[#12110f] border-b border-[#efe9de]/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Press Quotes Bar */}
        <div className="mb-20 pb-16 border-b border-[#efe9de]/[0.06]">
          <div className="text-left mb-8 text-xs text-[#8a847a]">
            Publications and reviews
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {PRESS_QUOTES.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#1c1a18] border border-[#efe9de]/[0.06] p-5 rounded-lg flex flex-col justify-between space-y-4"
              >
                <p className="text-xs text-[#aaa398] leading-relaxed">
                  "{item.quote}"
                </p>
                <div className="pt-3 border-t border-[#efe9de]/[0.06] text-xs font-medium text-[#efe9de]">
                  {item.publication}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Reviews Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-left">
          <div className="space-y-2">
            <div className="text-xs text-[#8a847a]">
              Client impressions
            </div>
            <h2 className="text-3xl sm:text-4xl font-normal text-[#efe9de] font-editorial">
              Audition notes
            </h2>
            <div className="flex items-center gap-2 text-xs text-[#8a847a]">
              <div className="flex text-[#c59b4b]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="font-mono-nums text-[#efe9de]">4.94</span>
              <span>•</span>
              <span>412 verified auditions</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                activeFilter === 'all'
                  ? 'bg-[#262421] text-[#efe9de] border-[#efe9de]/20'
                  : 'bg-transparent text-[#8a847a] border-transparent hover:text-[#efe9de]'
              }`}
            >
              All reviews
            </button>
            <button
              onClick={() => setActiveFilter('5')}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                activeFilter === '5'
                  ? 'bg-[#262421] text-[#efe9de] border-[#efe9de]/20'
                  : 'bg-transparent text-[#8a847a] border-transparent hover:text-[#efe9de]'
              }`}
            >
              5 stars only
            </button>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#1c1a18] border border-[#efe9de]/[0.08] rounded-xl p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#8a847a]">
                  <div className="flex text-[#c59b4b]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <span className="font-mono-nums">{rev.date}</span>
                </div>

                <h4 className="text-sm font-medium text-[#efe9de] leading-snug">
                  "{rev.title}"
                </h4>

                <p className="text-xs text-[#aaa398] leading-relaxed">
                  {rev.content}
                </p>
              </div>

              <div className="pt-3 border-t border-[#efe9de]/[0.06] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#efe9de]">{rev.author}</span>
                  {rev.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#aaa398]">
                      <CheckCircle className="w-3 h-3 text-[#aaa398]" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-[#8a847a]">
                  {rev.role} • {rev.location}
                </div>
                <div className="text-[11px] text-[#aaa398] font-mono-nums pt-1">
                  Instrument: {rev.productName}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
