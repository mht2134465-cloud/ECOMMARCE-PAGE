import React, { useState, useRef } from 'react';
import { Play, Pause, ArrowRight, Check, Activity } from 'lucide-react';
import { CURRENCIES } from '../data/products';

export default function HeroSection({
  product,
  onAddToCart,
  currency,
  onOpenQuickView
}) {
  const [activeFinishIndex, setActiveFinishIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [addedJustNow, setAddedJustNow] = useState(false);
  const audioContextRef = useRef(null);
  const oscillatorNodesRef = useRef([]);

  const currentFinish = product.finishes[activeFinishIndex];
  const currInfo = CURRENCIES[currency] || CURRENCIES.USD;
  const formattedPrice = `${currInfo.symbol}${Math.round(product.price * currInfo.rate)}`;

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

      const frequencies = [110, 164.81, 277.18, 415.30];
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 1.0);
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
      setIsPlayingAudio(true);
    }
  };

  const stopAudio = () => {
    if (oscillatorNodesRef.current?.masterGain && audioContextRef.current) {
      try {
        const { masterGain, ctx } = oscillatorNodesRef.current;
        masterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
        setTimeout(() => ctx.close(), 350);
      } catch (e) {}
    }
    setIsPlayingAudio(false);
  };

  const handleAdd = () => {
    onAddToCart(product, currentFinish);
    setAddedJustNow(true);
    setTimeout(() => setAddedJustNow(false), 1600);
  };

  return (
    <section className="relative pt-12 pb-20 md:py-24 border-b border-[#efe9de]/[0.08] animate-fade-rise">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Text & Action */}
          <div className="lg:col-span-6 space-y-8 text-left">
            
            {/* Context meta tag */}
            <div className="inline-flex items-center gap-2 text-xs text-[#aaa398]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c59b4b]"></span>
              <span className="font-mono-nums">MH Technologies • Batch 04</span>
              <span className="text-[#8a847a]">•</span>
              <span>Serialized edition of 500</span>
            </div>

            {/* Headline & Subhead */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#efe9de] font-editorial leading-[1.05]">
                Sound as architecture
              </h1>
              <p className="text-base sm:text-lg text-[#aaa398] font-normal leading-relaxed max-w-lg">
                The {product.name}. Engineered by MH Technologies from a single block of aerospace 6061-T6 aluminum with hand-matched planar magnetic diaphragms. Pure acoustic truth for mastering engineers and dedicated listeners.
              </p>
            </div>

            {/* Finish Selector */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between max-w-xs text-xs text-[#8a847a]">
                <span>Chassis finish</span>
                <span className="text-[#efe9de] transition-colors duration-200">{currentFinish.name}</span>
              </div>
              <div className="flex items-center gap-2.5">
                {product.finishes.map((finish, idx) => (
                  <button
                    key={finish.id}
                    onClick={() => setActiveFinishIndex(idx)}
                    className={`p-1 rounded-full border transition-all duration-200 ${
                      activeFinishIndex === idx
                        ? 'border-[#efe9de] scale-110'
                        : 'border-[#efe9de]/20 hover:border-[#efe9de]/50'
                    }`}
                    title={finish.name}
                  >
                    <span
                      className="block w-5 h-5 rounded-full transition-transform duration-200"
                      style={{ backgroundColor: finish.colorHex }}
                    ></span>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={handleAdd}
                className="btn-primary flex items-center justify-center gap-2.5 text-sm font-medium px-6 py-3 rounded-lg cursor-pointer group"
              >
                {addedJustNow ? (
                  <>
                    <Check className="w-4 h-4 text-[#161513]" />
                    <span>Added to bag</span>
                  </>
                ) : (
                  <>
                    <span>Acquire {product.name}</span>
                    <span className="font-mono-nums font-semibold">({formattedPrice})</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>

              <button
                onClick={() => onOpenQuickView(product)}
                className="btn-secondary text-sm font-normal px-5 py-3 rounded-lg"
              >
                Specifications
              </button>
            </div>

            {/* Spec Bar */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#efe9de]/[0.08] max-w-lg text-left">
              <div>
                <div className="text-xs text-[#8a847a]">Transducer</div>
                <div className="text-sm font-medium text-[#efe9de] mt-1 font-mono-nums">50mm planar</div>
                <div className="text-xs text-[#aaa398]">1.5μm membrane</div>
              </div>
              <div>
                <div className="text-xs text-[#8a847a]">Frequency scope</div>
                <div className="text-sm font-medium text-[#efe9de] mt-1 font-mono-nums">5 Hz — 54 kHz</div>
                <div className="text-xs text-[#aaa398]">Calibrated curve</div>
              </div>
              <div>
                <div className="text-xs text-[#8a847a]">Chassis alloy</div>
                <div className="text-sm font-medium text-[#efe9de] mt-1 font-mono-nums">6061-T6 billet</div>
                <div className="text-xs text-[#aaa398]">Zero resonance</div>
              </div>
            </div>

          </div>

          {/* Right: Flagship Visual & Listening Audition */}
          <div className="lg:col-span-6 flex flex-col items-center">
            
            {/* Image Box */}
            <div className="relative w-full max-w-lg aspect-square rounded-xl bg-[#1c1a18] border border-[#efe9de]/[0.08] p-8 flex items-center justify-center overflow-hidden transition-all duration-300">
              <img
                key={currentFinish.id}
                src={currentFinish.image}
                alt={`${product.name} in ${currentFinish.name}`}
                className="w-full h-full object-contain filter drop-shadow-md animate-fade-rise"
              />

              <div className="absolute top-4 left-4 bg-[#161513]/90 border border-[#efe9de]/10 px-2.5 py-1 rounded text-xs text-[#aaa398] font-mono-nums">
                {currentFinish.name}
              </div>

              <div className="absolute bottom-4 right-4 bg-[#161513]/90 border border-[#efe9de]/10 px-2.5 py-1 rounded text-xs text-[#aaa398] font-mono-nums flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Unit #084 / 500</span>
              </div>

              {/* Dynamic SVG harmonic acoustic sine wave line along bottom when playing */}
              {isPlayingAudio && (
                <div className="absolute bottom-0 left-0 right-0 h-10 overflow-hidden pointer-events-none opacity-40">
                  <svg className="w-full h-full" viewBox="0 0 400 40" preserveAspectRatio="none">
                    <path
                      d="M0 20 Q50 5, 100 20 T200 20 T300 20 T400 20"
                      fill="none"
                      stroke="#c59b4b"
                      strokeWidth="1.5"
                      className="animate-harmonic-wave"
                    />
                  </svg>
                </div>
              )}
            </div>

            {/* Listening Preview Console */}
            <div className="w-full max-w-lg mt-4 bg-[#1c1a18] border border-[#efe9de]/[0.08] rounded-lg p-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleAudioSimulation}
                  className={`w-9 h-9 rounded-md flex items-center justify-center transition-all duration-200 cursor-pointer ${
                    isPlayingAudio
                      ? 'bg-[#efe9de] text-[#161513] shadow-md shadow-[#efe9de]/10'
                      : 'bg-[#262421] text-[#efe9de] hover:bg-[#312e2a]'
                  }`}
                  aria-label={isPlayingAudio ? 'Stop audition' : 'Start audition'}
                >
                  {isPlayingAudio ? (
                    <Pause className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  )}
                </button>

                <div className="text-left">
                  <div className="text-xs font-medium text-[#efe9de] flex items-center gap-1.5">
                    <span>Acoustic stage audition</span>
                    {isPlayingAudio && (
                      <span className="text-[10px] text-emerald-400 font-mono-nums">
                        96kHz Lossless
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#8a847a]">
                    {isPlayingAudio ? 'Harmonic resonance active' : 'Click to preview acoustic staging'}
                  </div>
                </div>
              </div>

              {/* Quiet Spectrum Bars */}
              <div className="flex items-end gap-1 h-5 px-1">
                {[10, 18, 14, 22, 16, 20, 12, 16].map((h, i) => (
                  <div
                    key={i}
                    className={`w-1 rounded-sm transition-[height,background-color] duration-150 ${
                      isPlayingAudio ? 'bg-[#c59b4b]' : 'bg-[#262421]'
                    }`}
                    style={{
                      height: isPlayingAudio
                        ? `${Math.max(4, (h * (1 + (i % 3) * 0.35)) % 20)}px`
                        : '4px'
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
