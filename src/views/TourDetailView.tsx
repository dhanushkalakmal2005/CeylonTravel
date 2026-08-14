import React, { useState } from 'react';
import { Tour, PageView } from '../types';
import { 
  Calendar, 
  Users, 
  MapPin, 
  Star, 
  Download, 
  CheckCircle2, 
  XCircle, 
  ArrowLeft, 
  Clock, 
  ShieldCheck, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface TourDetailViewProps {
  tour: Tour;
  onNavigate: (page: PageView) => void;
  onOpenDownloadModal: (tour: Tour) => void;
  onBookTour: (tourTitle: string, tourPrice: number) => void;
}

export const TourDetailView: React.FC<TourDetailViewProps> = ({
  tour,
  onNavigate,
  onOpenDownloadModal,
  onBookTour
}) => {
  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  const toggleDay = (dayNum: number) => {
    setExpandedDay(expandedDay === dayNum ? null : dayNum);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Top Breadcrumb navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-stone-500">
          <button
            onClick={() => onNavigate('home')}
            className="hover:text-[#0A2F24] cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <button
            onClick={() => onNavigate('tours')}
            className="hover:text-[#0A2F24] cursor-pointer"
          >
            Tours
          </button>
          <span>/</span>
          <span className="text-stone-900 truncate max-w-xs">{tour.title}</span>
        </div>
      </div>

      {/* Hero Header matching Screen 4 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden min-h-[360px] sm:min-h-[440px] flex items-end p-6 sm:p-10 text-white">
          <img
            src={tour.image}
            alt={tour.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#D99B35] text-[#0A2F24] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                {tour.isPremium ? 'PREMIUM TOUR' : `${tour.category} EXPEDITION`}
              </span>
              <span className="bg-white/20 backdrop-blur-xs text-white text-xs font-medium px-3 py-1 rounded-full">
                {tour.durationLabel}
              </span>
              <span className="bg-white/20 backdrop-blur-xs text-white text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#D99B35] text-[#D99B35]" />
                {tour.rating} ({tour.reviewCount} verified reviews)
              </span>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              {tour.title}
            </h1>

            <p className="text-stone-200 text-sm sm:text-base leading-relaxed max-w-2xl">
              {tour.shortDescription}
            </p>
          </div>
        </div>
      </div>

      {/* Main Two-Column Content Layout matching Screen 4 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (Narrative, Itinerary Timeline, Inclusions) */}
          <div className="lg:col-span-8 space-y-10">
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-white rounded-2xl border border-stone-200/90 shadow-xs text-xs">
              <div>
                <span className="text-stone-400 block mb-0.5 font-medium">Duration</span>
                <span className="font-bold text-stone-900 flex items-center gap-1 text-sm">
                  <Calendar className="w-4 h-4 text-[#0A2F24]" />
                  {tour.durationLabel}
                </span>
              </div>
              <div>
                <span className="text-stone-400 block mb-0.5 font-medium">Group Style</span>
                <span className="font-bold text-stone-900 flex items-center gap-1 text-sm">
                  <Users className="w-4 h-4 text-[#0A2F24]" />
                  {tour.groupSize}
                </span>
              </div>
              <div>
                <span className="text-stone-400 block mb-0.5 font-medium">Best Season</span>
                <span className="font-bold text-stone-900 flex items-center gap-1 text-sm">
                  <Clock className="w-4 h-4 text-[#0A2F24]" />
                  {tour.bestSeason}
                </span>
              </div>
              <div>
                <span className="text-stone-400 block mb-0.5 font-medium">Activity Pace</span>
                <span className="font-bold text-[#0A2F24] text-sm">
                  {tour.activityLevel}
                </span>
              </div>
            </div>

            {/* The Experience Narrative */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-[#0A2F24]">
                The Experience
              </h2>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                {tour.fullDescription}
              </p>
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-600">
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-stone-50 border border-stone-100">
                  <Sparkles className="w-4 h-4 text-[#D99B35]" />
                  <span>Private Chauffeur with English fluency throughout</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-stone-50 border border-stone-100">
                  <Sparkles className="w-4 h-4 text-[#D99B35]" />
                  <span>Flexible daily pacing &amp; bespoke timing adjustments</span>
                </div>
              </div>
            </div>

            {/* Day-by-Day Interactive Itinerary */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif-display text-2xl font-bold text-[#0A2F24]">
                    Day-by-Day Itinerary
                  </h2>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Click each day to view full excursion notes, meals, and accommodations
                  </p>
                </div>
                <button
                  onClick={() => setExpandedDay(expandedDay === null ? 1 : null)}
                  className="text-xs font-semibold text-[#0A2F24] hover:underline cursor-pointer"
                >
                  {expandedDay === null ? 'Expand Days' : 'Collapse All'}
                </button>
              </div>

              <div className="space-y-3">
                {tour.itinerary.map((day) => {
                  const isExpanded = expandedDay === day.day;
                  return (
                    <div
                      key={day.day}
                      className="border border-stone-200 rounded-xl overflow-hidden transition-all duration-200"
                    >
                      <button
                        onClick={() => toggleDay(day.day)}
                        className="w-full p-4 flex items-center justify-between text-left bg-stone-50 hover:bg-stone-100/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-[#0A2F24] text-white font-bold text-xs flex items-center justify-center shrink-0">
                            {day.day}
                          </span>
                          <div>
                            <span className="text-[11px] font-bold text-[#D99B35] uppercase tracking-wider block">
                              {day.location}
                            </span>
                            <span className="font-semibold text-stone-900 text-sm">
                              {day.title}
                            </span>
                          </div>
                        </div>

                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-stone-500" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-stone-500" />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="p-5 bg-white border-t border-stone-200 text-xs sm:text-sm space-y-4 animate-in fade-in">
                          <p className="text-stone-700 leading-relaxed">
                            {day.description}
                          </p>

                          <div>
                            <span className="font-bold text-stone-900 block mb-2 text-xs uppercase tracking-wider">
                              Daily Highlights:
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {day.highlights.map((hl, idx) => (
                                <div key={idx} className="flex items-start gap-2 text-xs text-stone-600">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                                  <span>{hl}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pt-3 border-t border-stone-100 flex flex-wrap gap-4 text-xs text-stone-500">
                            <div>
                              <span className="font-semibold text-stone-700">Meals: </span>
                              {day.meals}
                            </div>
                            <div>
                              <span className="font-semibold text-stone-700">Stay: </span>
                              {day.stay}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions and Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Inclusions */}
              <div className="bg-white rounded-2xl p-6 border border-stone-200 space-y-3">
                <h3 className="font-serif-display text-lg font-bold text-stone-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  <span>What’s Included</span>
                </h3>
                <ul className="space-y-2 text-xs text-stone-700">
                  {tour.included.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">•</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="bg-white rounded-2xl p-6 border border-stone-200 space-y-3">
                <h3 className="font-serif-display text-lg font-bold text-stone-900 flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-stone-400" />
                  <span>What’s Excluded</span>
                </h3>
                <ul className="space-y-2 text-xs text-stone-600">
                  {tour.excluded.map((exc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-stone-400 font-bold">•</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Curated Accommodations */}
            {tour.accommodations && tour.accommodations.length > 0 && (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 space-y-4">
                <h2 className="font-serif-display text-2xl font-bold text-[#0A2F24]">
                  Featured Accommodations
                </h2>
                <p className="text-xs text-stone-500">
                  Hand-selected boutique heritage villas, tea bungalows, and 5-star eco-resorts.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {tour.accommodations.map((hotel, idx) => (
                    <div
                      key={idx}
                      className="border border-stone-200 rounded-xl overflow-hidden flex flex-col group hover:shadow-md transition-shadow"
                    >
                      <div className="h-40 overflow-hidden relative">
                        <img
                          src={hotel.image}
                          alt={hotel.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded">
                          ★ {hotel.rating}
                        </div>
                      </div>
                      <div className="p-3.5 space-y-1">
                        <span className="text-[10px] uppercase font-bold text-[#D99B35] block">
                          {hotel.location}
                        </span>
                        <h4 className="font-bold text-sm text-stone-900">{hotel.name}</h4>
                        <p className="text-xs text-stone-500">{hotel.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column Floating Booking Card matching Screen 4 */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200 shadow-xl space-y-6">
              {/* Pricing Header */}
              <div className="border-b border-stone-100 pb-5">
                <span className="text-xs text-stone-500 font-medium block">Starting Tariff</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-3xl sm:text-4xl font-bold text-[#0A2F24] font-serif-display">
                    ${tour.pricePerPerson}
                  </span>
                  <span className="text-xs text-stone-500">per person (twin share)</span>
                </div>
              </div>

              {/* Quick Details */}
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between py-2 border-b border-stone-100">
                  <span className="text-stone-500 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#0A2F24]" />
                    Duration
                  </span>
                  <span className="font-semibold text-stone-900">{tour.durationLabel} / {tour.durationDays - 1} Nights</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-stone-100">
                  <span className="text-stone-500 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#0A2F24]" />
                    Group Size
                  </span>
                  <span className="font-semibold text-stone-900">{tour.groupSize}</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-stone-100">
                  <span className="text-stone-500 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#0A2F24]" />
                    Key Stops
                  </span>
                  <span className="font-semibold text-stone-900 text-right truncate max-w-[150px]">
                    Sigiriya, Kandy, Ella, Yala
                  </span>
                </div>
              </div>

              {/* Booking Actions */}
              <div className="space-y-3 pt-2">
                <button
                  id="tour-request-book-btn"
                  onClick={() => onBookTour(tour.title, tour.pricePerPerson)}
                  className="w-full bg-[#D99B35] hover:bg-[#C88D2B] text-[#0A2F24] font-bold py-3.5 px-4 rounded-xl text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>Request to Book</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  id="tour-download-itinerary-btn"
                  onClick={() => onOpenDownloadModal(tour)}
                  className="w-full bg-white hover:bg-stone-50 text-stone-800 border border-stone-300 font-semibold py-3 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#0A2F24]" />
                  <span>Download Itinerary (PDF)</span>
                </button>
              </div>

              {/* Included Highlights Bullet list */}
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80 space-y-2 text-xs">
                <span className="font-bold text-stone-800 block text-[11px] uppercase tracking-wider">
                  Guaranteed Standards
                </span>
                <div className="space-y-1.5 text-stone-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A2F24] shrink-0" />
                    <span>Private AC Vehicle &amp; Chauffeur</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A2F24] shrink-0" />
                    <span>5-Star &amp; Boutique Heritage Stays</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A2F24] shrink-0" />
                    <span>All National Park &amp; UNESCO Fees Included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A2F24] shrink-0" />
                    <span>24/7 Dedicated Concierge Support</span>
                  </div>
                </div>
              </div>

              {/* Direct Concierge Box */}
              <div className="p-4 rounded-2xl bg-[#0A2F24]/5 border border-[#0A2F24]/10 text-xs space-y-1">
                <div className="font-bold text-[#0A2F24] flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-[#D99B35]" />
                  <span>Have questions before booking?</span>
                </div>
                <p className="text-stone-600">
                  Chat with our Colombo travel designers directly on WhatsApp at{' '}
                  <span className="font-semibold text-stone-900">+94 77 123 4567</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
