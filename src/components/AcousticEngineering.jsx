import React, { useState } from 'react';
import { Cpu, Wind, Shield, Zap, CheckCircle2, ChevronRight } from 'lucide-react';

export default function AcousticEngineering() {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      title: 'Planar Magnetic Membrane',
      tagline: '1.5-micron aerospace polyimide substrate',
      desc: 'Conventional cone drivers suffer from breakup distortion and delayed transient decay. Our planar magnetic membrane is suspended between opposing neodymium N52 magnet arrays, moving in total uniform phase across 100% of its surface area.',
      metric: '0.018%',
      metricLabel: 'Total Harmonic Distortion',
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80',
      specs: [
        '50mm diameter active transducer area',
        'Laser-etched serpentine voice coils in pure silver',
        'Instantaneous 15-microsecond impulse response'
      ]
    },
    {
      title: 'Monolithic 6061-T6 Billet',
      tagline: 'CNC machined from a solid 4.2kg aluminum block',
      desc: 'Extruded plastic shells flex and radiate parasitic standing waves that color acoustic timbre. Every AETHER chassis begins as a solid billet of aerospace aluminum, carved over four hours by 5-axis robotic milling.',
      metric: 'Zero dB',
      metricLabel: 'Parasitic Cabinet Resonance',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
      specs: [
        'Anodized scratch-proof micro-ceramic surface',
        'Precision acoustic ports tuned via Helmholtz modeling',
        'Magnetic snap-lock memory foam ear cushions'
      ]
    },
    {
      title: 'Analogue Pure Signal Path',
      tagline: 'Oxygen-free continuous-cast monocrystalline cabling',
      desc: 'Loss of micro-detail occurs when signals traverse cheap copper junctions. We furnish each instrument with matched balanced silver-plated conductors and custom gold-plated Pentaconn 4.4mm connectors.',
      metric: '99.9999%',
      metricLabel: 'Oxygen-Free Copper Purity',
      image: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=1000&q=80',
      specs: [
        'Independently shielded left/right differential runs',
        'Kevlar reinforced strain relief braid',
        'Negligible capacitance (12pF per foot)'
      ]
    }
  ];

  const current = pillars[activeTab];

  return (
    <section id="craft" className="py-24 bg-[#0a0b0d] border-b border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-left space-y-3 mb-14 max-w-2xl">
          <div className="text-[11px] uppercase tracking-[0.25em] text-[#c7a762] font-semibold">
            Engineering Manifesto
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white font-display">
            Acoustic Integrity Down to the Micron
          </h2>
          <p className="text-sm text-neutral-400">
            We reject synthetic DSP coloration, plastic injection molds, and planned obsolescence. Every element is serviceable, modular, and engineered to last decades.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-3 mb-10 border-b border-white/[0.08] pb-4">
          {pillars.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-medium tracking-wide transition-all ${
                activeTab === idx
                  ? 'bg-[#181a20] text-white border border-[#c7a762]/40 shadow-sm'
                  : 'text-neutral-400 hover:text-white bg-transparent border border-transparent'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeTab === idx ? 'bg-[#c7a762]' : 'bg-neutral-600'}`}></span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Details Column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div>
              <span className="text-xs uppercase font-mono text-[#c7a762] tracking-wider">
                {current.tagline}
              </span>
              <h3 className="text-2xl font-light text-white font-display mt-1">
                {current.title}
              </h3>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed">
              {current.desc}
            </p>

            {/* Metric Callout */}
            <div className="p-4 rounded-xl bg-[#13151b] border border-white/[0.08] flex items-center justify-between">
              <div>
                <div className="text-2xl font-semibold text-white font-mono-nums">
                  {current.metric}
                </div>
                <div className="text-xs text-neutral-400 mt-0.5">
                  {current.metricLabel}
                </div>
              </div>
              <div className="text-[11px] text-[#c7a762] font-mono border border-[#c7a762]/30 px-2 py-1 rounded bg-[#c7a762]/5">
                Lab Verified
              </div>
            </div>

            {/* Bullet Highlights */}
            <div className="space-y-2.5 pt-2">
              {current.specs.map((spec, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-[#c7a762] shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#14161c] border border-white/[0.08] shadow-2xl">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d] via-transparent to-transparent opacity-80"></div>
              
              <div className="absolute bottom-6 left-6 right-6 text-left">
                <div className="text-[10px] uppercase font-mono tracking-widest text-[#c7a762]">
                  Copenhagen Research Laboratory
                </div>
                <div className="text-sm font-medium text-white mt-1">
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
