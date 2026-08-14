import React from 'react';
import { PageView } from '../types';
import { Globe, Users, HeartHandshake, Award, ArrowRight, ShieldCheck, Sparkles, MapPin } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (page: PageView) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-12 pb-16">
      {/* Top Split Section matching Screen 6 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-stone-200 shadow-sm">
          {/* Left Column Text */}
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#0A2F24]/10 text-[#0A2F24]">
              About Travel Ceylon
            </span>
            <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A2F24] leading-tight">
              We Know Sri Lanka. We Love Sharing It.
            </h1>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-xl">
              We are a collective of local experts, storytellers, and travel enthusiasts dedicated to revealing the authentic soul of our island home. Our journeys are crafted with deep respect for the land and its people.
            </p>
            <div className="pt-2">
              <button
                id="about-plan-trip-cta"
                onClick={() => onNavigate('plan')}
                className="bg-[#D99B35] hover:bg-[#C88D2B] text-[#0A2F24] font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer group"
              >
                <span>Plan Your Custom Journey</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column Portrait of Ceylon Tea Plucker */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-72 sm:h-80 lg:h-96 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80"
              alt="Sri Lankan Local Artisan and Host"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="text-[11px] font-bold text-[#D99B35] uppercase tracking-wider block">
                Local Hospitality
              </span>
              <span className="font-serif-display text-base font-bold">
                Warm Smiles &amp; Island Authenticity
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Card Layout matching Screen 6 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1 (Large Left Card - Our Story) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#D99B35] font-bold block">
                Heritage &amp; Origins
              </span>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0A2F24]">
                Our Story
              </h2>
              <p className="text-stone-700 text-sm leading-relaxed">
                Born from a shared passion for exploration, Travel Ceylon started as a small group of friends mapping out hidden trails and lesser-known villages. Today, we are proud to offer meticulously curated itineraries that go beyond typical tourist routes, focusing on immersive cultural encounters and pristine natural landscapes.
              </p>
            </div>

            {/* Orange vertical accent bar quote box */}
            <div className="border-l-4 border-[#D99B35] pl-4 py-2 bg-stone-50/80 rounded-r-xl">
              <p className="font-serif-display italic text-stone-800 text-sm sm:text-base leading-relaxed">
                “To travel is to discover that everyone is wrong about other countries.”
              </p>
              <span className="text-xs text-stone-500 font-medium block mt-1">
                — Aldous Huxley
              </span>
            </div>
          </div>

          {/* Right Side 2 Stacked Cards (Our Mission & Local Expertise) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Card 2 (Our Mission) */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-sm space-y-3 flex-1 flex flex-col justify-center">
              <div className="w-10 h-10 rounded-xl bg-[#0A2F24]/10 text-[#0A2F24] flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="font-serif-display text-xl font-bold text-stone-900">
                Our Mission
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                To connect curious travelers with the authentic heart of Sri Lanka through sustainable and respectful tourism that preserves ancient heritage and supports local communities.
              </p>
            </div>

            {/* Card 3 (Local Expertise) */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-sm space-y-3 flex-1 flex flex-col justify-center">
              <div className="w-10 h-10 rounded-xl bg-[#0A2F24]/10 text-[#0A2F24] flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-serif-display text-xl font-bold text-stone-900">
                Local Expertise
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Our guides aren't just experts; they are locals sharing their heritage, ensuring you see the island through their eyes and gain access to places seldom seen by conventional tours.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Numbers Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A2F24] text-white rounded-3xl p-8 sm:p-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-emerald-800/80">
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-bold text-[#D99B35] font-serif-display">12+</div>
              <div className="text-xs text-stone-300 uppercase tracking-wider mt-1">Years Curating Journeys</div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-bold text-[#D99B35] font-serif-display">100%</div>
              <div className="text-xs text-stone-300 uppercase tracking-wider mt-1">Local Sri Lankan Guides</div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-bold text-[#D99B35] font-serif-display">99.4%</div>
              <div className="text-xs text-stone-300 uppercase tracking-wider mt-1">5-Star Client Reviews</div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-bold text-[#D99B35] font-serif-display">24/7</div>
              <div className="text-xs text-stone-300 uppercase tracking-wider mt-1">Direct Island Concierge</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
