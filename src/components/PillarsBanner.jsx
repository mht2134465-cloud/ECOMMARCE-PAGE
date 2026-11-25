import React from 'react';
import { Layers, Disc3, ShieldAlert, RotateCcw, Award } from 'lucide-react';

export default function PillarsBanner() {
  const pillars = [
    {
      icon: Layers,
      title: '6061-T6 Billet Aluminum',
      subtitle: 'Single-block CNC machining eliminates unwanted acoustic chassis resonance.'
    },
    {
      icon: Disc3,
      title: 'Hand-Calibrated Drivers',
      subtitle: 'Every planar membrane is individually tensioned and matched within ±0.2 dB.'
    },
    {
      icon: RotateCcw,
      title: '60-Day Studio Audition',
      subtitle: 'Evaluate in your private acoustic listening room with zero return friction.'
    },
    {
      icon: Award,
      title: '5-Year Atelier Warranty',
      subtitle: 'Comprehensive coverage for drivers, crossover electronics, and structural chassis.'
    }
  ];

  return (
    <section className="border-b border-white/[0.08] bg-[#0e1014] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-start gap-4 text-left">
                <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#c7a762] shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-medium text-white tracking-wide">
                    {item.title}
                  </h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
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
