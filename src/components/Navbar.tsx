import React, { useState } from 'react';
import { PageView } from '../types';
import { Compass, Search, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: PageView; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'destinations', label: 'Destinations' },
    { id: 'tours', label: 'Tours' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'about', label: 'About Us' },
    { id: 'guide', label: 'Travel Guide' }
  ];

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-stone-200/80 transition-all shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-hidden"
          >
            <div className="w-10 h-10 rounded-full bg-[#0A2F24] flex items-center justify-center text-[#D99B35] shadow-xs group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif-display text-2xl font-bold tracking-tight text-[#0A2F24] block leading-none">
                Travel Ceylon
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#C88D2B] font-semibold block mt-0.5">
                Luxury & Wonder
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id || (link.id === 'tours' && currentPage === 'tour-detail');
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-sm font-medium transition-all relative py-2 cursor-pointer focus:outline-hidden ${
                    isActive
                      ? 'text-[#0A2F24] font-semibold'
                      : 'text-stone-600 hover:text-[#0A2F24]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0A2F24] rounded-full transition-all" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="global-search-btn"
              onClick={onOpenSearch}
              className="p-2.5 text-stone-600 hover:text-[#0A2F24] hover:bg-stone-100 rounded-full transition-colors cursor-pointer"
              title="Search destinations and tours"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              id="nav-plan-trip-btn"
              onClick={() => handleNavClick('plan')}
              className="bg-[#0A2F24] hover:bg-[#062018] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-all shadow-xs hover:shadow-md cursor-pointer flex items-center gap-2 group"
            >
              <span>Plan Your Trip</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-search-btn"
              onClick={onOpenSearch}
              className="p-2 text-stone-600 hover:text-[#0A2F24] rounded-lg"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-[#0A2F24] rounded-lg focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-2">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id || (link.id === 'tours' && currentPage === 'tour-detail');
            return (
              <button
                key={link.id}
                id={`mobile-nav-${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0A2F24]/10 text-[#0A2F24] font-semibold'
                    : 'text-stone-700 hover:bg-stone-50 hover:text-[#0A2F24]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-3 border-t border-stone-100">
            <button
              id="mobile-plan-trip-cta"
              onClick={() => handleNavClick('plan')}
              className="w-full bg-[#0A2F24] text-white py-3 rounded-lg font-medium text-center shadow-xs flex items-center justify-center gap-2"
            >
              <span>Plan Your Trip</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
