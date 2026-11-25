import React from 'react';
import { Layers, Disc3, RotateCcw, ShieldCheck } from 'lucide-react';

export default function PillarsBanner() {
  const pillars = [
    {
      icon: Layers,
      title: '6061-T6 billet aluminum',
      subtitle: 'Single-block CNC milling eliminates cabinet resonance'
    },
    {
      icon: Disc3,
      title: 'Hand-matched drivers',
      subtitle: 'Planar membranes tensioned within ±0.2 dB channel matching'
    },
    {
      icon: RotateCcw,
      title: '60-day home audition',
      subtitle: 'Evaluate in your private listening room with complimentary returns'
    },
    {
      icon: ShieldCheck,
      title: '5-year atelier warranty',
      subtitle: 'Coverage across planar diaphragms, crossovers, and structural chassis'
    }
  ];

  return (
    <section className="border-b border-[#efe9de]/[0.08] bg-[#12110f] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-start gap-3.5 text-left">
                <div className="p-2 rounded-lg bg-[#1c1a18] border border-[#efe9de]/[0.08] text-[#aaa398] shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-medium text-[#efe9de]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#8a847a] leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
