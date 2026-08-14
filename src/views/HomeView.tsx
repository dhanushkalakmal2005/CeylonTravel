import React, { useState } from 'react';
import { DESTINATIONS, TOURS, EXPERIENCES } from '../data/travelData';
import { Destination, Tour, Experience, PageView } from '../types';
import { 
  ArrowRight, 
  MapPin, 
  Calendar, 
  Search, 
  Compass, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  HeartHandshake, 
  Trees, 
  ChevronRight 
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: PageView) => void;
  onSelectDestination: (dest: Destination) => void;
  onSelectTour: (tour: Tour) => void;
  onSelectExperience: (exp: Experience) => void;
  onSearchWithFilters: (destination: string, duration: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectDestination,
  onSelectTour,
  onSelectExperience,
  onSearchWithFilters
}) => {
  const [selectedDest, setSelectedDest] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchWithFilters(selectedDest, selectedDuration);
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Hero Section */}
      <section className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex items-center justify-center -mt-8 pt-12 pb-24 overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=2000&q=85"
            alt="Sigiriya Rock Fortress Sri Lanka"
            className="w-full h-full object-cover object-center scale-105 transform duration-1000"
          />
          {/* Subtle contrast gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35" />
          <div className="absolute inset-0 bg-[#0A2F24]/25 mix-blend-multiply" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white mt-4 sm:mt-8 space-y-6">
          <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white drop-shadow-md">
            Discover the Wonder of Sri Lanka
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-stone-200 font-normal max-w-2xl mx-auto leading-relaxed drop-shadow-xs">
            Immerse yourself in ancient heritage, pristine beaches, and lush landscapes with curated journeys designed for the modern explorer.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              id="hero-explore-btn"
              onClick={() => onNavigate('destinations')}
              className="w-full sm:w-auto bg-[#D99B35] hover:bg-[#C88D2B] text-[#0A2F24] font-bold text-base px-8 py-3.5 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Explore Sri Lanka</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-plan-btn"
              onClick={() => onNavigate('plan')}
              className="w-full sm:w-auto bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/40 font-semibold text-base px-8 py-3.5 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Plan Your Journey</span>
            </button>
          </div>
        </div>

        {/* Floating Search & Booking Widget */}
        <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 z-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-3 sm:p-4 border border-stone-200/80">
            <form onSubmit={handleHeroSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              {/* Destination selector */}
              <div className="sm:col-span-5 relative">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600 mb-1">
                  Destination
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#D99B35] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="hero-destination-select"
                    value={selectedDest}
                    onChange={(e) => setSelectedDest(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-9 pr-8 py-2.5 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] focus:ring-1 focus:ring-[#0A2F24] cursor-pointer appearance-none"
                  >
                    <option value="">Where to? (All Destinations)</option>
                    <option value="Cultural Triangle">Cultural Triangle (Sigiriya &amp; Anuradhapura)</option>
                    <option value="Central Highlands">Central Highlands (Ella &amp; Nuwara Eliya)</option>
                    <option value="Southern Coast">Southern Coast (Galle &amp; Mirissa)</option>
                    <option value="Yala">Yala Safari &amp; Wildlife</option>
                    <option value="Colombo">Colombo (City &amp; Dining)</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Duration selector */}
              <div className="sm:col-span-4 relative">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600 mb-1">
                  Duration
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#D99B35] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="hero-duration-select"
                    value={selectedDuration}
                    onChange={(e) => setSelectedDuration(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-9 pr-8 py-2.5 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] focus:ring-1 focus:ring-[#0A2F24] cursor-pointer appearance-none"
                  >
                    <option value="">Select duration (Any)</option>
                    <option value="5">Short Escape (3 - 5 Days)</option>
                    <option value="7">Classic Week (7 Days)</option>
                    <option value="10">Grand Journey (10+ Days)</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Search submit button */}
              <div className="sm:col-span-3 sm:self-end">
                <button
                  id="hero-search-submit"
                  type="submit"
                  className="w-full bg-[#0A2F24] hover:bg-[#062018] text-white font-semibold py-2.5 sm:py-3 px-4 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-xs hover:shadow-md cursor-pointer group"
                >
                  <Search className="w-4 h-4 text-[#D99B35] group-hover:scale-110 transition-transform" />
                  <span>Search Tours</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Popular Destinations Highlight Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#D99B35] font-bold block mb-1">
              Top Regions &amp; Cities
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0A2F24]">
              Iconic Sri Lankan Destinations
            </h2>
          </div>
          <button
            id="home-view-all-destinations"
            onClick={() => onNavigate('destinations')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2F24] hover:text-[#D99B35] transition-colors self-start md:self-auto cursor-pointer"
          >
            <span>Explore All Destinations</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTINATIONS.slice(0, 4).map((dest) => (
            <div
              key={dest.id}
              onClick={() => onSelectDestination(dest)}
              className="group bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-bold text-[#0A2F24] flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#D99B35] text-[#D99B35]" />
                  <span>{dest.rating}</span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="text-[11px] uppercase tracking-wider text-[#D99B35] font-semibold block">
                    {dest.region}
                  </span>
                  <h3 className="font-serif-display text-2xl font-bold text-white leading-tight">
                    {dest.name}
                  </h3>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                  {dest.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100">
                  {dest.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-stone-100 text-stone-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curated Journeys Section */}
      <section className="bg-stone-100/70 py-16 border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#D99B35] font-bold block mb-1">
                Handcrafted Itineraries
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0A2F24]">
                Featured Travel Expeditions
              </h2>
            </div>
            <button
              id="home-view-all-tours"
              onClick={() => onNavigate('tours')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2F24] hover:text-[#D99B35] transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>View All Tour Packages</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {TOURS.slice(0, 3).map((tour) => (
              <div
                key={tour.id}
                onClick={() => onSelectTour(tour)}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {tour.isCuratorsPick && (
                    <div className="absolute top-3 left-3 bg-[#D99B35] text-[#0A2F24] font-bold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full shadow-xs">
                      Curator's Pick
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs text-white text-xs font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                    <span>★ {tour.rating}</span>
                    <span className="text-stone-300">•</span>
                    <span>{tour.durationLabel}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-[#D99B35] block mb-1">
                      {tour.category}
                    </span>
                    <h3 className="font-serif-display text-xl font-bold text-stone-900 group-hover:text-[#0A2F24] transition-colors leading-snug">
                      {tour.title}
                    </h3>
                    <p className="text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                      {tour.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-stone-400 block font-medium">Starting from</span>
                      <span className="text-lg font-bold text-[#0A2F24]">${tour.pricePerPerson}</span>
                      <span className="text-xs text-stone-500"> /pp</span>
                    </div>

                    <div className="w-9 h-9 rounded-full bg-[#0A2F24] text-white flex items-center justify-center group-hover:bg-[#D99B35] group-hover:text-[#0A2F24] transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Experiences Bento Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#0A2F24] text-white p-8 sm:p-12 lg:p-16">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#D99B35] font-bold">
              Immersive Ceylon
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Curated Experiences for the Curious Soul
            </h2>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              From private sunrise leopard tracking in Yala and authentic tea estate masterclasses to ancient village cooking and secluded ocean sails.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                id="home-explore-experiences-btn"
                onClick={() => onNavigate('experiences')}
                className="bg-[#D99B35] hover:bg-[#C88D2B] text-[#0A2F24] font-bold text-sm px-6 py-3 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span>View All Experiences</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                id="home-plan-custom-trip-btn"
                onClick={() => onNavigate('plan')}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-medium text-sm px-6 py-3 rounded-xl transition-all cursor-pointer"
              >
                <span>Build Custom Itinerary</span>
              </button>
            </div>
          </div>

          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-25 lg:opacity-40 pointer-events-none hidden sm:block">
            <img
              src="https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80"
              alt="Nine Arch Bridge Sri Lanka"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Trust & Craftsmanship Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#D99B35] font-bold block mb-1">
            Why Travel With Us
          </span>
          <h2 className="font-serif-display text-3xl font-bold text-[#0A2F24]">
            Crafting Unforgettable Memories
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="p-6 bg-white rounded-2xl border border-stone-200/80 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0A2F24]/10 text-[#0A2F24] flex items-center justify-center mx-auto">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-serif-display text-lg font-bold text-stone-900">100% Local Curators</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Every itinerary is designed and accompanied by passionate Sri Lankan natives with deep regional knowledge.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-stone-200/80 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0A2F24]/10 text-[#0A2F24] flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif-display text-lg font-bold text-stone-900">Bespoke Tailoring</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Tailor every single day to your personal cadence, dietary preferences, and travel style with ease.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-stone-200/80 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0A2F24]/10 text-[#0A2F24] flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif-display text-lg font-bold text-stone-900">24/7 VIP Concierge</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Direct WhatsApp and telephone access to your personal island host from departure through return.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-stone-200/80 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0A2F24]/10 text-[#0A2F24] flex items-center justify-center mx-auto">
              <Trees className="w-6 h-6" />
            </div>
            <h3 className="font-serif-display text-lg font-bold text-stone-900">Sustainable Tourism</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              We partner exclusively with ethical wildlife sanctuaries, local cooperatives, and eco-certified stays.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
