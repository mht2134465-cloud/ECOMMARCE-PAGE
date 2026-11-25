import React from 'react';
import { Truck, RotateCcw, ShieldCheck } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#12110f] border-b border-[#efe9de]/[0.08] text-[13px] text-[#aaa398] py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c59b4b]"></span>
          <span className="text-[#efe9de] font-medium">MH Technologies</span>
          <span className="text-[#8a847a]">•</span>
          <span>Batch 04 allocation open — Calibrated in Copenhagen</span>
        </div>

        <div className="flex items-center gap-6 text-xs text-[#8a847a]">
          <div className="flex items-center gap-1.5 hover:text-[#efe9de] transition-colors">
            <Truck className="w-3.5 h-3.5" />
            <span>Complimentary global air freight</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 hover:text-[#efe9de] transition-colors">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>60-day in-home trial</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 hover:text-[#efe9de] transition-colors">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>5-year artisan guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
}
