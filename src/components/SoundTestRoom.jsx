import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

export default function SoundTestRoom() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeProfile, setActiveProfile] = useState('symphony');
  const [soundstageMode, setSoundstageMode] = useState('binaural');
  const audioContextRef = useRef(null);
  const oscillatorsRef = useRef([]);

  const profiles = [
    {
      id: 'symphony',
      name: 'Orchestral dynamic range',
      tempo: 'Mahler No. 2 • High dynamic contrast',
      desc: 'Reveals the transient attack of kettle drums and high string shimmer without phase cancellation.',
      frequencies: [65.4, 130.8, 196.0, 392.0, 659.25],
      spectrum: { sub: '22 Hz sub-bass', air: '48 kHz air band' }
    },
    {
      id: 'jazz',
      name: 'Nordic jazz trio',
      tempo: 'Double bass, felt piano and brush cymbals',
      desc: 'Tests woody tactile pluck of upright bass and immediate snare decay in an intimate acoustic room.',
      frequencies: [98.0, 146.8, 220.0, 329.6, 440.0],
      spectrum: { sub: 'Tactile string pluck', air: 'Brushed brass' }
    },
    {
      id: 'electronic',
      name: 'Analogue synthesizer master',
      tempo: 'Fast square waves and transient control',
      desc: 'Tests sub-bass speed and impulse response without thermal driver compression.',
      frequencies: [55.0, 110.0, 220.0, 330.0, 550.0],
      spectrum: { sub: 'Tight sub-bass', air: 'Pristine edges' }
    }
  ];

  const currentProfile = profiles.find((p) => p.id === activeProfile) || profiles[0];

  const stopAudio = () => {
    if (audioContextRef.current) {
      try {
        oscillatorsRef.current.forEach((node) => {
          node.gain.gain.exponentialRampToValueAtTime(0.0001, audioContextRef.current.currentTime + 0.2);
          setTimeout(() => node.osc.stop(), 250);
        });
        setTimeout(() => {
          if (audioContextRef.current?.state !== 'closed') {
            audioContextRef.current.close();
          }
        }, 300);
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
      masterGain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.6);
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
    <section id="listening-room" className="py-24 bg-[#161513] border-b border-[#efe9de]/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-2 mb-12 max-w-xl mx-auto">
          <div className="text-xs text-[#8a847a]">
            Audition room
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal text-[#efe9de] font-editorial">
            The listening room
          </h2>
          <p className="text-xs sm:text-sm text-[#aaa398]">
            Simulate how planar architecture renders transients and decay across diverse mastering sources.
          </p>
        </div>

        {/* Listening Station Console */}
        <div className="max-w-3xl mx-auto bg-[#1c1a18] border border-[#efe9de]/[0.08] rounded-xl p-6 sm:p-8 text-left">
          
          {/* Top Console Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#efe9de]/[0.06]">
            <div className="flex items-center gap-3.5">
              <button
                onClick={handleTogglePlay}
                className={`w-11 h-11 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                  isPlaying
                    ? 'bg-[#efe9de] text-[#161513]'
                    : 'bg-[#262421] text-[#efe9de] hover:bg-[#312e2a]'
                }`}
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>

              <div>
                <div className="text-sm font-medium text-[#efe9de]">
                  {currentProfile.name}
                </div>
                <div className="text-xs text-[#8a847a] mt-0.5">
                  {currentProfile.tempo}
                </div>
              </div>
            </div>

            {/* Soundstage Selector */}
            <div className="flex items-center gap-1 bg-[#12110f] p-1 rounded-lg border border-[#efe9de]/[0.06] self-start sm:self-auto">
              {['studio', 'binaural', 'open field'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setSoundstageMode(mode)}
                  className={`px-2.5 py-1 text-xs rounded capitalize transition-colors ${
                    soundstageMode === mode
                      ? 'bg-[#262421] text-[#efe9de]'
                      : 'text-[#8a847a] hover:text-[#efe9de]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Equalizer Spectrum */}
          <div className="py-6 border-b border-[#efe9de]/[0.06]">
            <div className="flex items-end justify-between gap-1 h-20 px-2 bg-[#12110f] rounded-lg p-3 border border-[#efe9de]/[0.04]">
              {Array.from({ length: 24 }).map((_, i) => {
                const baseH = [15, 24, 40, 60, 80, 90, 70, 50, 35, 25, 45, 65, 80, 85, 60, 40, 30, 45, 65, 70, 50, 35, 20, 12][i] || 20;
                const animatedHeight = isPlaying
                  ? Math.max(6, (baseH * (1 + Math.sin((i + Date.now() / 200) * 0.4) * 0.35)))
                  : 4;

                return (
                  <div key={i} className="flex-1 flex flex-col items-center h-full justify-end">
                    <div
                      className={`w-full max-w-[6px] rounded-xs transition-[height] duration-150 ${
                        isPlaying ? (i > 14 ? 'bg-[#c59b4b]' : 'bg-[#efe9de]') : 'bg-[#262421]'
                      }`}
                      style={{ height: `${animatedHeight}%` }}
                    ></div>
                  </div>
                );
              })}
            </div>
            
            <div className="flex justify-between text-[11px] text-[#8a847a] font-mono-nums mt-2 px-1">
              <span>20 Hz</span>
              <span>1 kHz</span>
              <span>10 kHz</span>
              <span>54 kHz</span>
            </div>
          </div>

          {/* Preset Selector Grid */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
            {profiles.map((p) => (
              <button
                key={p.id}
                onClick={() => handleSelectProfile(p)}
                className={`p-3.5 rounded-lg text-left border transition-colors cursor-pointer ${
                  activeProfile === p.id
                    ? 'bg-[#262421] border-[#efe9de]/20 text-[#efe9de]'
                    : 'bg-[#12110f] border-[#efe9de]/[0.06] text-[#aaa398] hover:border-[#efe9de]/15'
                }`}
              >
                <div className="text-xs font-medium text-[#efe9de]">{p.name}</div>
                <p className="text-xs text-[#8a847a] mt-1.5 line-clamp-2 leading-relaxed">
                  {p.desc}
                </p>
                <div className="mt-3 text-[10px] text-[#8a847a] font-mono-nums">
                  {p.spectrum.sub}
                </div>
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
