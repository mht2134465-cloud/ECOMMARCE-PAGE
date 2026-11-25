import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function NewsletterAndFooter({ onShowToast }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      if (onShowToast) {
        onShowToast('Inscribed in the Atelier ledger');
      }
    }
  };

  return (
    <footer className="bg-[#12110f] text-[#8a847a] text-xs border-t border-[#efe9de]/[0.08]">
      
      {/* Newsletter */}
      <div className="border-b border-[#efe9de]/[0.06] py-16">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <div className="text-xs text-[#8a847a]">
            Private allocation ledger
          </div>

          <h3 className="text-2xl sm:text-3xl font-normal text-[#efe9de] font-editorial">
            Advance notice for numbered batches
          </h3>

          <p className="text-xs text-[#aaa398] leading-relaxed">
            Subscribers receive 48-hour advance reservation rights for serialized hardware batches and listening salon invitations.
          </p>

          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex gap-2 pt-2">
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-[#1c1a18] border border-[#efe9de]/10 rounded-lg px-3.5 py-2.5 text-xs text-[#efe9de] placeholder-[#8a847a] focus:outline-none focus:border-[#efe9de]/30"
            />
            <button
              type="submit"
              className="btn-primary text-xs px-4 py-2.5 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              {subscribed ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#161513]" />
                  <span>Subscribed</span>
                </>
              ) : (
                <>
                  <span>Join ledger</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Links & Showrooms */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-left">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-base font-normal tracking-[0.14em] text-[#efe9de] font-editorial uppercase">
              Aether Atelier
            </div>
            <p className="text-xs text-[#aaa398] max-w-sm leading-relaxed">
              Precision acoustic hardware and planar magnetic monitors. Hand-calibrated in Copenhagen, Denmark.
            </p>

            {/* Listening Salons */}
            <div className="pt-2 space-y-1 text-xs text-[#8a847a]">
              <div className="text-[#efe9de] mb-1 font-medium">Audition salons:</div>
              <div>Copenhagen: Bredgade 42</div>
              <div>Tokyo: Minami-Aoyama 5-Chome</div>
              <div>New York: 74 Crosby Street</div>
              <div>London: Berkeley Square</div>
            </div>
          </div>

          {/* Links 1 */}
          <div className="space-y-3">
            <div className="text-xs text-[#efe9de] font-medium">
              Instruments
            </div>
            <ul className="space-y-2 text-xs text-[#8a847a]">
              <li><a href="#catalog" className="hover:text-[#efe9de] transition-colors">Studio 01 Planar</a></li>
              <li><a href="#catalog" className="hover:text-[#efe9de] transition-colors">Sphere 360 Acoustic</a></li>
              <li><a href="#catalog" className="hover:text-[#efe9de] transition-colors">Pulse Ceramic ANC</a></li>
              <li><a href="#catalog" className="hover:text-[#efe9de] transition-colors">Valvola Tube DAC</a></li>
              <li><a href="#catalog" className="hover:text-[#efe9de] transition-colors">Linear Horizon Bar</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div className="space-y-3">
            <div className="text-xs text-[#efe9de] font-medium">
              Acoustic craft
            </div>
            <ul className="space-y-2 text-xs text-[#8a847a]">
              <li><a href="#craft" className="hover:text-[#efe9de] transition-colors">Planar transducer physics</a></li>
              <li><a href="#craft" className="hover:text-[#efe9de] transition-colors">6061 billet machining</a></li>
              <li><a href="#listening-room" className="hover:text-[#efe9de] transition-colors">Listening room</a></li>
              <li><a href="#reviews" className="hover:text-[#efe9de] transition-colors">Mastering test notes</a></li>
            </ul>
          </div>

          {/* Links 3 */}
          <div className="space-y-3">
            <div className="text-xs text-[#efe9de] font-medium">
              Client services
            </div>
            <ul className="space-y-2 text-xs text-[#8a847a]">
              <li><a href="#" className="hover:text-[#efe9de] transition-colors">60-day home trial</a></li>
              <li><a href="#" className="hover:text-[#efe9de] transition-colors">5-year warranty terms</a></li>
              <li><a href="#" className="hover:text-[#efe9de] transition-colors">Calibration certificate</a></li>
              <li><a href="#" className="hover:text-[#efe9de] transition-colors">Concierge audio support</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 mt-10 border-t border-[#efe9de]/[0.06] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#8a847a]">
          <div>
            © {new Date().getFullYear()} Aether Audio Systems ApS. Copenhagen, Denmark.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-[#efe9de] cursor-pointer">Privacy charter</span>
            <span className="hover:text-[#efe9de] cursor-pointer">Terms of audition</span>
            <span className="hover:text-[#efe9de] cursor-pointer">Acoustic patents</span>
          </div>
        </div>

      </div>

    </footer>
  );
}
