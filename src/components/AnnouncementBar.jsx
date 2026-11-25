import React from 'react';
import { ShieldCheck, Truck, Clock } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#121419] border-b border-white/[0.06] text-xs text-neutral-300 py-2.5 px-4 tracking-wide">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-neutral-400">
          <span className="inline-block w-2 h-2 rounded-full bg-[#c7a762] animate-pulse"></span>
          <span className="text-neutral-200 font-medium">BATCH 04 ALLOCATION OPEN</span>
          <span className="hidden sm:inline text-neutral-600">•</span>
          <span className="hidden sm:inline">Handcrafted in Copenhagen</span>
        </div>

        <div className="flex items-center gap-6 text-[11px] text-neutral-400">
          <div className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
            <Truck className="w-3.5 h-3.5 text-[#c7a762]" />
            <span>Complimentary Global Air Freight ($350+)</span>
          </div>
          <div className="hidden lg:flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
            <Clock className="w-3.5 h-3.5 text-[#c7a762]" />
            <span>60-Day Studio Trial</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
            <ShieldCheck className="w-3.5 h-3.5 text-[#c7a762]" />
            <span>5-Year Atelier Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
}
