import React, { useState, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, ArrowRight, ShieldCheck, Sparkles, Check } from 'lucide-react';
import { CURRENCIES } from '../data/products';

export default function HeroSection({
  product,
  onAddToCart,
  currency,
  onOpenQuickView
}) {
  const [activeFinishIndex, setActiveFinishIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioMode, setAudioMode] = useState('Studio Reference');
  const [addedJustNow, setAddedJustNow] = useState(false);
  const audioContextRef = useRef(null);
  const oscillatorNodesRef = useRef([]);

  const currentFinish = product.finishes[activeFinishIndex];
  const currInfo = CURRENCIES[currency] || CURRENCIES.USD;
  const formattedPrice = `${currInfo.symbol}${Math.round(product.price * currInfo.rate)}`;

  // Web Audio API ambient acoustic chord synthesis (warm, pleasant audiophile tone)
  const toggleAudioSimulation = () => {
    if (isPlayingAudio) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  const startAudio = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;

      const ctx = new AudioContext();
      audioContextRef.current = ctx;

      // Create warm minor 9th / ambient chord: A2 (110Hz), E3 (164.8Hz), C#4 (277.2Hz), G#4 (415.3Hz)
      const frequencies = [110, 164.81, 277.18, 415.30];
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 1.2);
      masterGain.connect(ctx.destination);

      const oscs = frequencies.map((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start();
        return { osc, gain };
      });

      oscillatorNodesRef.current = { ctx, masterGain, oscs };
      setIsPlayingAudio(true);
    } catch (e) {
      console.log('AudioContext not supported or permitted', e);
      setIsPlayingAudio(true); // fallback visual animation
    }
  };

  const stopAudio = () => {
    if (oscillatorNodesRef.current?.masterGain && audioContextRef.current) {
      try {
        const { masterGain, ctx } = oscillatorNodesRef.current;
        masterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
        setTimeout(() => {
          ctx.close();
        }, 500);
      } catch (e) {}
    }
    setIsPlayingAudio(false);
  };

  const handleAdd = () => {
    onAddToCart(product, currentFinish);
    setAddedJustNow(true);
    setTimeout(() => setAddedJustNow(false), 2000);
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-20 md:py-24 border-b border-white/[0.08]">
      {/* Subtle architectural background gradients (no slop, purely ambient) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-[#c7a762]/[0.04] via-transparent to-transparent blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Storytelling & Action */}
          <div className="lg:col-span-6 space-y-7 text-left">
            
            {/* Meta badge */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] text-[11px] uppercase tracking-[0.2em] text-[#c7a762]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c7a762]"></span>
              <span>{product.badge}</span>
              <span className="text-neutral-500">•</span>
              <span className="text-neutral-400">Strictly 500 Serialized Units</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white font-display leading-[1.08]">
                Sound as <br />
                <span className="font-serif italic font-normal text-neutral-100">Pure Architecture</span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-400 font-normal leading-relaxed max-w-xl">
                The <strong className="text-white font-medium">{product.name}</strong>. Precision-machined from single-billet aerospace 6061-T6 aluminum with hand-matched 50mm planar magnetic diaphragms. Pure acoustic truth.
              </p>
            </div>

            {/* Color Finish Selector */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between max-w-xs text-xs text-neutral-400">
                <span>Atelier Finish:</span>
                <span className="text-white font-medium">{currentFinish.name}</span>
              </div>
              <div className="flex items-center gap-3">
                {product.finishes.map((finish, idx) => (
                  <button
                    key={finish.id}
                    onClick={() => setActiveFinishIndex(idx)}
                    className={`relative p-1 rounded-full border transition-all ${
                      activeFinishIndex === idx
                        ? 'border-[#c7a762] scale-110'
                        : 'border-white/20 hover:border-white/50'
                    }`}
                    title={finish.name}
                  >
                    <span
                      className="block w-6 h-6 rounded-full shadow-inner"
                      style={{ backgroundColor: finish.colorHex }}
                    ></span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price & Primary CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={handleAdd}
                className="flex items-center justify-center gap-3 bg-[#c7a762] hover:bg-[#d6b772] text-[#0c0d10] font-semibold text-sm px-7 py-3.5 rounded-lg shadow-lg hover:shadow-[#c7a762]/10 transition-all cursor-pointer group"
              >
                {addedJustNow ? (
                  <>
                    <Check className="w-4 h-4 text-black stroke-[3]" />
                    <span>Added to Atelier Bag</span>
                  </>
                ) : (
                  <>
                    <span>Acquire {product.name}</span>
                    <span className="font-mono-nums font-bold">({formattedPrice})</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>

              <button
                onClick={() => onOpenQuickView(product)}
                className="flex items-center justify-center gap-2 bg-white/[0.05] hover:bg-white/[0.08] text-white border border-white/10 hover:border-white/20 text-sm font-medium px-5 py-3.5 rounded-lg transition-all"
              >
                Inspect Engineering Specs
              </button>
            </div>

            {/* Acoustic Specs Pill Bar */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.07] max-w-xl text-left">
              <div>
                <div className="text-[11px] text-neutral-500 uppercase tracking-wider">Acoustic Driver</div>
                <div className="text-sm font-medium text-neutral-200 mt-0.5">50mm Planar</div>
                <div className="text-[11px] text-neutral-500">1.5μm Membrane</div>
              </div>
              <div>
                <div className="text-[11px] text-neutral-500 uppercase tracking-wider">Frequency Scope</div>
                <div className="text-sm font-medium text-neutral-200 mt-0.5">5 Hz – 54 kHz</div>
                <div className="text-[11px] text-neutral-500">Ultra Hi-Res</div>
              </div>
              <div>
                <div className="text-[11px] text-neutral-500 uppercase tracking-wider">Chassis Billet</div>
                <div className="text-sm font-medium text-neutral-200 mt-0.5">6061-T6 Alloy</div>
                <div className="text-[11px] text-neutral-500">Zero Resonance</div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual & Interactive Sound Visualizer */}
          <div className="lg:col-span-6 flex flex-col items-center">
            
            {/* Main Stage Product Frame */}
            <div className="relative w-full max-w-lg aspect-square rounded-2xl bg-gradient-to-b from-[#181a20] to-[#101216] border border-white/[0.08] p-6 sm:p-8 flex items-center justify-center shadow-2xl group overflow-hidden">
              
              {/* Subtle radial glow matching finish */}
              <div
                className="absolute inset-0 opacity-20 transition-all duration-700 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${currentFinish.colorHex} 0%, transparent 70%)`
                }}
              ></div>

              {/* Product Photography */}
              <img
                src={currentFinish.image}
                alt={`${product.name} in ${currentFinish.name}`}
                className="w-full h-full object-contain relative z-10 filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)] transition-all duration-500 group-hover:scale-105"
              />

              {/* Floating Finish Badge */}
              <div className="absolute top-4 left-4 z-20 bg-[#0b0c0e]/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[11px] font-mono-nums text-neutral-300">
                Finish: {currentFinish.name}
              </div>

              {/* Floating Serialized Badge */}
              <div className="absolute bottom-4 right-4 z-20 bg-[#0b0c0e]/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[11px] text-[#c7a762] flex items-center gap-1.5 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Batch 04 • Unit #084/500</span>
              </div>
            </div>

            {/* Interactive Listening Room Controller Strip */}
            <div className="w-full max-w-lg mt-4 bg-[#14161c] border border-white/[0.08] rounded-xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleAudioSimulation}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    isPlayingAudio
                      ? 'bg-[#c7a762] text-black shadow-lg shadow-[#c7a762]/20'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                  aria-label={isPlayingAudio ? 'Pause Sound Preview' : 'Play Sound Preview'}
                  title="Simulate acoustic stage"
                >
                  {isPlayingAudio ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>

                <div className="text-left">
                  <div className="text-xs font-medium text-white flex items-center gap-2">
                    <span>Acoustic Stage Audition</span>
                    {isPlayingAudio && (
                      <span className="text-[10px] text-emerald-400 font-mono tracking-wider animate-pulse">
                        LIVE 96kHz
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    {isPlayingAudio ? 'Lossless harmonic resonance active' : 'Click to hear acoustic staging simulation'}
                  </div>
                </div>
              </div>

              {/* Live Spectrum Visualizer Bars */}
              <div className="flex items-end gap-1 h-6 px-2">
                {[12, 22, 16, 26, 18, 24, 14, 20].map((height, i) => (
                  <div
                    key={i}
                    className={`w-1 rounded-full transition-all duration-200 ${
                      isPlayingAudio ? 'bg-[#c7a762]' : 'bg-white/20'
                    }`}
                    style={{
                      height: isPlayingAudio
                        ? `${Math.max(4, (height * (1 + (i % 3) * 0.4)) % 24)}px`
                        : '4px',
                      transitionDelay: `${i * 40}ms`
                    }}
                  ></div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
