import React, { useState } from 'react';
import { PageView } from '../types';
import { Compass, Mail, ArrowRight, Instagram, Facebook, Twitter, Youtube, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleLinkClick = (page: PageView) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#052219] text-stone-300 border-t border-emerald-950">
      {/* Top Main Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#0A3D2F] flex items-center justify-center text-[#D99B35] shadow-xs">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-serif-display text-2xl font-bold tracking-tight text-white">
                Travel Ceylon
              </span>
            </div>
            <p className="text-stone-300 text-sm leading-relaxed max-w-sm">
              Curating exceptional travel experiences across the beautiful island of Sri Lanka. From sacred ancient kingdoms to misty tea plantations and untouched tropical coasts.
            </p>
            <div className="pt-2">
              <div className="text-xs uppercase tracking-widest text-[#D99B35] font-semibold mb-2">
                Stay Inspired
              </div>
              {subscribed ? (
                <div className="flex items-center gap-2 text-emerald-400 text-sm bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/60">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Thank you for subscribing to Ceylon Journeys!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="footer-email-input"
                      type="email"
                      required
                      placeholder="Your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#082B21] border border-emerald-900/80 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-stone-400 focus:outline-hidden focus:border-[#D99B35]"
                    />
                  </div>
                  <button
                    id="footer-subscribe-btn"
                    type="submit"
                    className="bg-[#D99B35] hover:bg-[#C88D2B] text-[#0A2F24] font-semibold px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-1 shrink-0"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Explore Links */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase font-sans">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  id="footer-link-destinations"
                  onClick={() => handleLinkClick('destinations')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Destinations
                </button>
              </li>
              <li>
                <button
                  id="footer-link-tours"
                  onClick={() => handleLinkClick('tours')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Curated Tours
                </button>
              </li>
              <li>
                <button
                  id="footer-link-experiences"
                  onClick={() => handleLinkClick('experiences')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Signature Experiences
                </button>
              </li>
              <li>
                <button
                  id="footer-link-plan"
                  onClick={() => handleLinkClick('plan')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Custom Itineraries
                </button>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase font-sans">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  id="footer-link-about"
                  onClick={() => handleLinkClick('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  id="footer-link-guide"
                  onClick={() => handleLinkClick('guide')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Travel Guide
                </button>
              </li>
              <li>
                <button
                  id="footer-link-contact"
                  onClick={() => handleLinkClick('plan')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Concierge
                </button>
              </li>
              <li>
                <span className="text-stone-500 cursor-not-allowed">
                  Careers (Coming Soon)
                </span>
              </li>
            </ul>
          </div>

          {/* Legal / Contact Info */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase font-sans">
              Colombo Office
            </h4>
            <div className="space-y-2 text-sm text-stone-300">
              <p>124 Galle Road, Colombo 03, Sri Lanka</p>
              <p>WhatsApp: +94 77 123 4567</p>
              <p>Email: hello@travelceylon.com</p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-[#082B21] flex items-center justify-center text-stone-300 hover:text-white hover:bg-[#0A3D2F] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#facebook"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-[#082B21] flex items-center justify-center text-stone-300 hover:text-white hover:bg-[#0A3D2F] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#twitter"
                  aria-label="Twitter"
                  className="w-8 h-8 rounded-full bg-[#082B21] flex items-center justify-center text-stone-300 hover:text-white hover:bg-[#0A3D2F] transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="#youtube"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-[#082B21] flex items-center justify-center text-stone-300 hover:text-white hover:bg-[#0A3D2F] transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© 2024 Travel Ceylon. Designed &amp; Developed by Danushka Lakmal</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-stone-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-stone-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-stone-300 cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
