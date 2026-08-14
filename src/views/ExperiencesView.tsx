import React from 'react';
import { EXPERIENCES } from '../data/travelData';
import { Experience, PageView } from '../types';
import { Sparkles, ArrowRight, Star, Clock, MapPin } from 'lucide-react';

interface ExperiencesViewProps {
  onSelectExperience: (exp: Experience) => void;
  onNavigate: (page: PageView) => void;
}

export const ExperiencesView: React.FC<ExperiencesViewProps> = ({
  onSelectExperience,
  onNavigate
}) => {
  return (
    <div className="space-y-12 pb-16">
      {/* Top Split Header Section matching Screen 5 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm">
          {/* Left Title & Summary */}
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#0A2F24]/10 text-[#0A2F24]">
              Signature Immersions
            </span>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0A2F24] leading-tight">
              Curated Experiences
            </h1>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-xl">
              Immerse yourself in the soul of Sri Lanka. From the untamed wild to serene mountain retreats, discover moments that linger long after your journey ends.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <button
                id="experiences-plan-trip-cta"
                onClick={() => onNavigate('plan')}
                className="bg-[#D99B35] hover:bg-[#C88D2B] text-[#0A2F24] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Customize Your Experience</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-64 sm:h-72 lg:h-80 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=900&q=80"
              alt="Tea Hills Sunrise Sri Lanka"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="text-[10px] font-bold tracking-widest uppercase text-[#D99B35] block">
                Central Highlands
              </span>
              <span className="font-serif-display text-lg font-bold">
                Golden Dawn in the Tea Valleys
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Curated Bento Grid matching Screen 5 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs uppercase tracking-wider font-bold text-stone-500">
            Select An Experience to Explore
          </span>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-12 gap-5 sm:gap-6">
          {/* 1. The Wild (Large Featured Card - left side on desktop) */}
          {EXPERIENCES.filter((e) => e.id === 'the-wild').map((exp) => (
            <div
              key={exp.id}
              onClick={() => onSelectExperience(exp)}
              className="col-span-12 lg:col-span-7 group relative rounded-3xl overflow-hidden min-h-[380px] sm:min-h-[440px] cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-end p-6 sm:p-8"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="relative z-10 space-y-2 text-white">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#D99B35] text-[#0A2F24]">
                  {exp.badge || 'THE WILD'}
                </span>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-white group-hover:text-[#D99B35] transition-colors">
                  {exp.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-200 line-clamp-2 max-w-lg">
                  {exp.shortDesc}
                </p>
                <div className="pt-2 flex items-center gap-4 text-xs text-stone-300">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#D99B35]" /> {exp.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#D99B35]" /> {exp.duration}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* 2. Tea & Mountains (Top Right) */}
          {EXPERIENCES.filter((e) => e.id === 'tea-mountains').map((exp) => (
            <div
              key={exp.id}
              onClick={() => onSelectExperience(exp)}
              className="col-span-12 lg:col-span-5 group relative rounded-3xl overflow-hidden min-h-[280px] cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-end p-6"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

              <div className="relative z-10 space-y-1.5 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-white/20 backdrop-blur-xs text-white">
                  {exp.badge || 'HIGHLANDS'}
                </span>
                <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#D99B35] transition-colors">
                  {exp.title}
                </h3>
                <p className="text-xs text-stone-200 line-clamp-2">{exp.shortDesc}</p>
              </div>
            </div>
          ))}

          {/* 3. Culinary Arts */}
          {EXPERIENCES.filter((e) => e.id === 'culinary-arts').map((exp) => (
            <div
              key={exp.id}
              onClick={() => onSelectExperience(exp)}
              className="col-span-12 sm:col-span-6 lg:col-span-4 group relative rounded-3xl overflow-hidden min-h-[260px] cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-6"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="relative z-10 space-y-1 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#D99B35] text-[#0A2F24]">
                  GASTRONOMY
                </span>
                <h3 className="font-serif-display text-xl font-bold text-white group-hover:text-[#D99B35] transition-colors">
                  {exp.title}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2">{exp.shortDesc}</p>
              </div>
            </div>
          ))}

          {/* 4. Heritage */}
          {EXPERIENCES.filter((e) => e.id === 'heritage').map((exp) => (
            <div
              key={exp.id}
              onClick={() => onSelectExperience(exp)}
              className="col-span-12 sm:col-span-6 lg:col-span-4 group relative rounded-3xl overflow-hidden min-h-[260px] cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-6"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="relative z-10 space-y-1 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-white/20 backdrop-blur-xs text-white">
                  HERITAGE
                </span>
                <h3 className="font-serif-display text-xl font-bold text-white group-hover:text-[#D99B35] transition-colors">
                  {exp.title}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2">{exp.shortDesc}</p>
              </div>
            </div>
          ))}

          {/* 5. Coastal Retreats */}
          {EXPERIENCES.filter((e) => e.id === 'coastal-retreats').map((exp) => (
            <div
              key={exp.id}
              onClick={() => onSelectExperience(exp)}
              className="col-span-12 sm:col-span-6 lg:col-span-4 group relative rounded-3xl overflow-hidden min-h-[260px] cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-6"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="relative z-10 space-y-1 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-white/20 backdrop-blur-xs text-white">
                  COASTAL
                </span>
                <h3 className="font-serif-display text-xl font-bold text-white group-hover:text-[#D99B35] transition-colors">
                  {exp.title}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2">{exp.shortDesc}</p>
              </div>
            </div>
          ))}

          {/* 6. Adventure */}
          {EXPERIENCES.filter((e) => e.id === 'adventure').map((exp) => (
            <div
              key={exp.id}
              onClick={() => onSelectExperience(exp)}
              className="col-span-12 sm:col-span-6 lg:col-span-6 group relative rounded-3xl overflow-hidden min-h-[260px] cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-6"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="relative z-10 space-y-1 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#D99B35] text-[#0A2F24]">
                  ADVENTURE
                </span>
                <h3 className="font-serif-display text-xl font-bold text-white group-hover:text-[#D99B35] transition-colors">
                  {exp.title}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2">{exp.shortDesc}</p>
              </div>
            </div>
          ))}

          {/* 7. Wellness */}
          {EXPERIENCES.filter((e) => e.id === 'wellness').map((exp) => (
            <div
              key={exp.id}
              onClick={() => onSelectExperience(exp)}
              className="col-span-12 sm:col-span-12 lg:col-span-6 group relative rounded-3xl overflow-hidden min-h-[260px] cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-6"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="relative z-10 space-y-1 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-white/20 backdrop-blur-xs text-white">
                  AYURVEDA
                </span>
                <h3 className="font-serif-display text-xl font-bold text-white group-hover:text-[#D99B35] transition-colors">
                  {exp.title}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2">{exp.shortDesc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
