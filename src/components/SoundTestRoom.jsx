import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Sliders, Music, Radio, Disc } from 'lucide-react';

export default function SoundTestRoom({ onAddToCart, product }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeProfile, setActiveProfile] = useState('symphony');
  const [soundstageMode, setSoundstageMode] = useState('binaural');
  const audioContextRef = useRef(null);
  const oscillatorsRef = useRef([]);

  const profiles = [
    {
      id: 'symphony',
      name: 'Orchestral Dynamic Range',
      tempo: 'Mahler No. 2 • High Dynamic Contrast',
      desc: 'Reveals the transient attack of kettle drums and high string shimmer without phase cancellation.',
      frequencies: [65.4, 130.8, 196.0, 392.0, 659.25], // C2, C3, G3, G4, E5
      spectrum: { sub: 'Visceral 22Hz', mids: 'Layered Woodwinds', air: 'Open Air 48kHz' }
    },
    {
      id: 'jazz',
      name: 'Nordic Jazz Trio',
      tempo: 'Double Bass, Felt Piano & Brush Cymbals',
      desc: 'Tests woody tactile pluck of upright bass and immediate snare decay in an intimate acoustic room.',
      frequencies: [98.0, 146.8, 220.0, 329.6, 440.0], // G2, D3, A3, E4, A4
      spectrum: { sub: 'Tactile String Pluck', mids: 'Rich Piano Resonance', air: 'Brushed Brass Metal' }
    },
    {
      id: 'electronic',
      name: 'Electronic Master Tape',
      tempo: 'Analogue Synthesizers & Sub-Bass Transient',
      desc: 'Tests sub-bass speed and impulse response without muddy distortion or thermal compression.',
      frequencies: [55.0, 110.0, 220.0, 330.0, 550.0], // A1, A2, A3, E4, C#5
      spectrum: { sub: 'Tight Sub-Bass Slam', mids: 'Crisp Analogue Sawtooth', air: 'Pristine Transient Edges' }
    }
  ];

  const currentProfile = profiles.find((p) => p.id === activeProfile) || profiles[0];

  const stopAudio = () => {
    if (audioContextRef.current) {
      try {
        oscillatorsRef.current.forEach((node) => {
          node.gain.gain.exponentialRampToValueAtTime(0.0001, audioContextRef.current.currentTime + 0.3);
          setTimeout(() => node.osc.stop(), 350);
        });
        setTimeout(() => {
          if (audioContextRef.current?.state !== 'closed') {
            audioContextRef.current.close();
          }
        }, 400);
      } catch (e) {}
    }
    oscillatorsRef.current = [];
    setIsPlaying(false);
  };

  const startAudio = (profile) => {
    stopAudio();
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) {
        setIsPlaying(true);
        return;
      }

      const ctx = new AudioContext();
      audioContextRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.8);
      masterGain.connect(ctx.destination);

      const oscNodes = profile.frequencies.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start();
        return { osc, gain };
      });

      oscillatorsRef.current = oscNodes;
      setIsPlaying(true);
    } catch (e) {
      console.log('AudioContext playback error', e);
      setIsPlaying(true);
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio(currentProfile);
    }
  };

  const handleSelectProfile = (p) => {
    setActiveProfile(p.id);
    if (isPlaying) {
      startAudio(p);
    }
  };

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  return (
    <section id="listening-room" className="py-24 bg-[#0e1015] border-b border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-14 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#c7a762] font-semibold">
            <Radio className="w-3.5 h-3.5" />
            <span>Virtual Acoustic Salon</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white font-display">
            The Interactive Listening Room
          </h2>
          <p className="text-sm text-neutral-400">
            Preview how planar magnetic architecture renders harmonic transients across diverse mastering sources.
          </p>
        </div>

        {/* Listening Station Console */}
        <div className="max-w-4xl mx-auto bg-[#14161d] border border-white/[0.09] rounded-2xl p-6 sm:p-10 shadow-2xl text-left">
          
          {/* Top Console Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
            <div className="flex items-center gap-3">
              <button
                onClick={handleTogglePlay}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  isPlaying
                    ? 'bg-[#c7a762] text-black shadow-lg shadow-[#c7a762]/30'
                    : 'bg-white text-black hover:bg-neutral-200'
                }`}
                aria-label={isPlaying ? 'Pause Track' : 'Play Track'}
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
              </button>

              <div>
                <div className="text-base font-medium text-white flex items-center gap-2">
                  <span>{currentProfile.name}</span>
                  {isPlaying && (
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono">
                      LIVE STREAMING 32-BIT
                    </span>
                  )}
                </div>
                <div className="text-xs text-neutral-400 mt-0.5">
                  {currentProfile.tempo}
                </div>
              </div>
            </div>

            {/* Soundstage Selector */}
            <div className="flex items-center gap-1.5 bg-[#0b0c0e] p-1.5 rounded-lg border border-white/10 self-start sm:self-auto">
              <span className="text-[11px] text-neutral-400 px-2 hidden md:inline">Acoustic Stage:</span>
              {['studio', 'binaural', 'open-field'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setSoundstageMode(mode)}
                  className={`px-2.5 py-1 text-xs rounded capitalize transition-all ${
                    soundstageMode === mode
                      ? 'bg-[#1e222a] text-[#c7a762] font-medium border border-white/10'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {mode.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Equalizer Visualizer Spectrum */}
          <div className="py-8 border-b border-white/[0.07]">
            <div className="flex items-end justify-between gap-1 sm:gap-2 h-24 sm:h-32 px-2 bg-[#0c0d11] rounded-xl p-4 border border-white/[0.05]">
              {Array.from({ length: 28 }).map((_, i) => {
                const baseH = [18, 25, 45, 60, 85, 95, 75, 55, 40, 30, 48, 70, 88, 92, 65, 45, 35, 50, 75, 80, 60, 42, 30, 22, 18, 14, 10, 8][i] || 20;
                const animatedHeight = isPlaying
                  ? Math.max(8, (baseH * (1 + Math.sin((i + Date.now() / 150) * 0.5) * 0.4)))
                  : 6;

                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      className={`w-full max-w-[8px] rounded-t transition-all duration-150 ${
                        isPlaying
                          ? i > 20
                            ? 'bg-[#e5c07b]'
                            : i > 8
                            ? 'bg-[#c7a762]'
                            : 'bg-[#9f8144]'
                          : 'bg-white/10'
                      }`}
                      style={{ height: `${animatedHeight}%` }}
                    ></div>
                  </div>
                );
              })}
            </div>
            
            <div className="flex justify-between text-[10px] text-neutral-500 font-mono mt-2 px-2">
              <span>20 Hz (Sub-Bass)</span>
              <span>1 kHz (Vocal Presence)</span>
              <span>10 kHz (Brilliance)</span>
              <span>54 kHz (Ultrasonic Air)</span>
            </div>
          </div>

          {/* Preset Selector Grid */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {profiles.map((p) => (
              <button
                key={p.id}
                onClick={() => handleSelectProfile(p)}
                className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                  activeProfile === p.id
                    ? 'bg-[#1a1d25] border-[#c7a762]/50 text-white'
                    : 'bg-[#0e1014] border-white/[0.06] text-neutral-400 hover:border-white/20 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{p.name}</span>
                  {activeProfile === p.id && (
                    <span className="w-2 h-2 rounded-full bg-[#c7a762]"></span>
                  )}
                </div>
                <p className="text-[11px] text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                  {p.desc}
                </p>
                <div className="mt-3 pt-2 border-t border-white/[0.06] text-[10px] text-neutral-400 font-mono">
                  {p.spectrum.sub} • {p.spectrum.air}
                </div>
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
