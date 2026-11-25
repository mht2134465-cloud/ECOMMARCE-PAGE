import React, { useState } from 'react';
import { ArrowRight, Check, Shield, Globe, Award } from 'lucide-react';

export default function NewsletterAndFooter({ onShowToast }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      if (onShowToast) {
        onShowToast('You are inscribed into the Atelier Private Ledger.');
      }
    }
  };

  return (
    <footer className="bg-[#08090b] text-neutral-400 text-xs border-t border-white/[0.08]">
      
      {/* Newsletter Section */}
      <div className="border-b border-white/[0.07] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="text-[11px] uppercase tracking-[0.3em] text-[#c7a762] font-semibold">
            The Atelier Private Ledger
          </div>

          <h3 className="text-3xl sm:text-4xl font-light text-white font-display">
            Priority Access to Numbered Allocations
          </h3>

          <p className="text-sm text-neutral-400 max-w-lg mx-auto leading-relaxed">
            Subscribers receive 48-hour advance reservation rights for serialized hardware batches, private listening salon invites, and acoustic whitepapers.
          </p>

          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              required
              placeholder="Enter your patron email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-[#121419] border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c7a762]"
            />
            <button
              type="submit"
              className="bg-[#c7a762] hover:bg-[#d8b874] text-black font-semibold text-xs px-6 py-3 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
            >
              {subscribed ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Inscribed</span>
                </>
              ) : (
                <>
                  <span>Join Ledger</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          <div className="flex items-center justify-center gap-6 text-[11px] text-neutral-500 pt-2">
            <span>• No commercial spam</span>
            <span>• Unsubscribe anytime</span>
            <span>• Strictly private & encrypted</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Showrooms */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-left">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xl font-semibold tracking-[0.22em] text-white font-display">
              AETHER ATELIER
            </div>
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              Precision acoustic hardware and planar magnetic listening instruments. Designed, calibrated, and hand-finished in Copenhagen, Denmark.
            </p>

            {/* Listening Salons */}
            <div className="pt-2 space-y-1.5 text-[11px] text-neutral-400 font-mono">
              <div className="text-white font-sans text-xs font-medium mb-1">Audition Salons:</div>
              <div>Copenhagen: Bredgade 42, 1260</div>
              <div>Tokyo: Minami-Aoyama 5-11-2, Minato-ku</div>
              <div>New York: 74 Crosby Street, SoHo</div>
              <div>London: 18 Berkeley Square, Mayfair</div>
            </div>
          </div>

          {/* Links 1: Instruments */}
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-wider text-white font-semibold">
              Instruments
            </div>
            <ul className="space-y-2 text-neutral-400 text-xs">
              <li><a href="#catalog" className="hover:text-white transition-colors">Studio 01 Planar</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Sphere 360 Acoustic</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Pulse Ceramic ANC</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Valvola Tube DAC</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Linear Horizon Bar</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Billet Stand & Docks</a></li>
            </ul>
          </div>

          {/* Links 2: Craft & Audio */}
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-wider text-white font-semibold">
              Craft & Acoustic
            </div>
            <ul className="space-y-2 text-neutral-400 text-xs">
              <li><a href="#craft" className="hover:text-white transition-colors">Planar Transducer Anatomy</a></li>
              <li><a href="#craft" className="hover:text-white transition-colors">6061 Billet Machining</a></li>
              <li><a href="#listening-room" className="hover:text-white transition-colors">Virtual Listening Room</a></li>
              <li><a href="#craft" className="hover:text-white transition-colors">Frequency Response Charts</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Mastering Engineer Papers</a></li>
            </ul>
          </div>

          {/* Links 3: Patron Services */}
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-wider text-white font-semibold">
              Patron Services
            </div>
            <ul className="space-y-2 text-neutral-400 text-xs">
              <li><a href="#" className="hover:text-white transition-colors">60-Day Studio Trial</a></li>
              <li><a href="#" className="hover:text-white transition-colors">5-Year Global Warranty</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Custom Monogram Engraving</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Serial Number Verification</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Carbon Neutral Logistics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Concierge Audio Support</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-12 mt-12 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <div>
            © {new Date().getFullYear()} AETHER Audio Systems ApS. All rights reserved. Copenhagen, Denmark.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-neutral-400 cursor-pointer">Privacy Charter</span>
            <span className="hover:text-neutral-400 cursor-pointer">Terms of Audition</span>
            <span className="hover:text-neutral-400 cursor-pointer">Acoustic Patents</span>
            <span className="hover:text-neutral-400 cursor-pointer">Accessibility</span>
          </div>
        </div>

      </div>

    </footer>
  );
}
