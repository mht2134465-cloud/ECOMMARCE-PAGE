import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function AcousticEngineering() {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      title: 'Planar magnetic membrane',
      tagline: '1.5-micron aerospace polyimide substrate',
      desc: 'Conventional cone drivers suffer from cone breakup and delayed transient decay. Our planar membrane is suspended between opposing neodymium N52 magnet arrays, moving in uniform phase across its entire surface area.',
      metric: '0.018%',
      metricLabel: 'Total harmonic distortion at 1kHz',
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80',
      specs: [
        '50mm diameter active transducer area',
        'Laser-etched serpentine voice coils in pure silver',
        '15-microsecond impulse response'
      ]
    },
    {
      title: 'Monolithic 6061-T6 billet',
      tagline: 'CNC machined from a solid 4.2kg aluminum block',
      desc: 'Extruded plastic shells flex and radiate standing waves that color acoustic timbre. Every MH Technologies chassis begins as a solid billet of aerospace aluminum, carved by 5-axis robotic milling.',
      metric: 'Zero dB',
      metricLabel: 'Parasitic cabinet resonance',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
      specs: [
        'Anodized scratch-resistant surface',
        'Precision acoustic ports tuned via Helmholtz modeling',
        'Magnetic snap-lock memory foam cushions'
      ]
    },
    {
      title: 'Pure analogue signal path',
      tagline: 'Continuous-cast monocrystalline cabling',
      desc: 'Micro-detail is lost when signals traverse poor solder junctions. Each instrument features matched silver-plated copper conductors and gold-plated 4.4mm Pentaconn balanced terminations.',
      metric: '99.9999%',
      metricLabel: 'Oxygen-free copper conductor purity',
      image: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=1000&q=80',
      specs: [
        'Independently shielded left and right differential runs',
        'Kevlar reinforced strain relief braid',
        'Low capacitance at 12pF per foot'
      ]
    }
  ];

  const current = pillars[activeTab];

  return (
    <section id="craft" className="py-24 bg-[#12110f] border-b border-[#efe9de]/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left space-y-2 mb-12 max-w-xl">
          <div className="text-xs text-[#8a847a]">
            Engineering principles
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal text-[#efe9de] font-editorial">
            Acoustic integrity down to the micron
          </h2>
          <p className="text-xs sm:text-sm text-[#aaa398]">
            We build modular, serviceable hardware engineered to last decades without synthetic processing.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-[#efe9de]/[0.08] pb-4">
          {pillars.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-normal transition-colors ${
                activeTab === idx
                  ? 'bg-[#1c1a18] text-[#efe9de] border border-[#efe9de]/15'
                  : 'text-[#aaa398] hover:text-[#efe9de] bg-transparent border border-transparent'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeTab === idx ? 'bg-[#c59b4b]' : 'bg-[#8a847a]'}`}></span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Details */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div>
              <div className="text-xs text-[#8a847a] font-mono-nums">
                {current.tagline}
              </div>
              <h3 className="text-2xl font-normal text-[#efe9de] font-editorial mt-1">
                {current.title}
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-[#aaa398] leading-relaxed">
              {current.desc}
            </p>

            {/* Metric Callout */}
            <div className="p-4 rounded-lg bg-[#1c1a18] border border-[#efe9de]/[0.08] flex items-center justify-between">
              <div>
                <div className="text-2xl font-medium text-[#efe9de] font-mono-nums">
                  {current.metric}
                </div>
                <div className="text-xs text-[#8a847a] mt-0.5">
                  {current.metricLabel}
                </div>
              </div>
              <div className="text-[11px] text-[#aaa398] font-mono-nums border border-[#efe9de]/10 px-2 py-1 rounded bg-[#262421]">
                Laboratory verified
              </div>
            </div>

            {/* Bullets */}
            <div className="space-y-2 pt-1">
              {current.specs.map((spec, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-[#aaa398]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#aaa398] shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#1c1a18] border border-[#efe9de]/[0.08]">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12110f] via-transparent to-transparent opacity-80"></div>
              
              <div className="absolute bottom-5 left-5 right-5 text-left">
                <div className="text-xs text-[#8a847a] font-mono-nums">
                  Copenhagen Research Laboratory
                </div>
                <div className="text-sm font-medium text-[#efe9de] mt-0.5">
                  Acoustic chamber reflection coefficient testing
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
