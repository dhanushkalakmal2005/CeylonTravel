import React, { useState } from 'react';
import { DESTINATIONS } from '../data/travelData';
import { Destination, PageView } from '../types';
import { Filter, Star, ArrowRight, Sparkles, MapPin, X } from 'lucide-react';

interface DestinationsViewProps {
  onSelectDestination: (dest: Destination) => void;
  onNavigate: (page: PageView) => void;
}

export const DestinationsView: React.FC<DestinationsViewProps> = ({
  onSelectDestination,
  onNavigate
}) => {
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedStyle, setSelectedStyle] = useState('Any Style');
  const [selectedBestFor, setSelectedBestFor] = useState('Everything');
  const [selectedDuration, setSelectedDuration] = useState('Any Duration');

  const filteredDestinations = DESTINATIONS.filter((dest) => {
    if (selectedRegion !== 'All Regions' && dest.region !== selectedRegion) {
      return false;
    }
    if (selectedStyle !== 'Any Style' && dest.travelStyle !== selectedStyle) {
      return false;
    }
    if (selectedBestFor !== 'Everything' && dest.bestFor !== selectedBestFor) {
      return false;
    }
    if (selectedDuration !== 'Any Duration' && !dest.suggestedDuration.includes(selectedDuration)) {
      return false;
    }
    return true;
  });

  const resetFilters = () => {
    setSelectedRegion('All Regions');
    setSelectedStyle('Any Style');
    setSelectedBestFor('Everything');
    setSelectedDuration('Any Duration');
  };

  const hasActiveFilters =
    selectedRegion !== 'All Regions' ||
    selectedStyle !== 'Any Style' ||
    selectedBestFor !== 'Everything' ||
    selectedDuration !== 'Any Duration';

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner matching Screen 2 */}
      <div className="relative rounded-3xl overflow-hidden min-h-[320px] sm:min-h-[380px] flex items-center justify-center -mt-4 text-center px-4 sm:px-6">
        <img
          src="https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=2000&q=80"
          alt="Ceylon Tea Hills"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/30" />
        <div className="absolute inset-0 bg-[#0A2F24]/30 mix-blend-multiply" />

        <div className="relative z-10 max-w-3xl space-y-3 text-white">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#D99B35] text-[#0A2F24]">
            Island Map &amp; Regions
          </span>
          <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            Explore Sri Lanka
          </h1>
          <p className="text-stone-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Discover ancient cities, pristine beaches, and mist-shrouded mountains. Curate your perfect tropical expedition.
          </p>
        </div>
      </div>

      {/* 4-Field Filter Bar matching Screen 2 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-stone-200/90 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-stone-900 font-semibold text-sm">
              <Filter className="w-4 h-4 text-[#D99B35]" />
              <span>Filter Destinations</span>
            </div>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-xs text-stone-500 hover:text-[#0A2F24] flex items-center gap-1 cursor-pointer font-medium"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Region Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                Region
              </label>
              <select
                id="filter-region-select"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] cursor-pointer"
              >
                <option value="All Regions">All Regions</option>
                <option value="Central Highlands">Central Highlands</option>
                <option value="Southern Coast">Southern Coast</option>
                <option value="Cultural Triangle">Cultural Triangle</option>
                <option value="Western Province">Western Province</option>
              </select>
            </div>

            {/* Travel Style Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                Travel Style
              </label>
              <select
                id="filter-style-select"
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] cursor-pointer"
              >
                <option value="Any Style">Any Style</option>
                <option value="Cultural & Heritage">Cultural &amp; Heritage</option>
                <option value="Adventure & Nature">Adventure &amp; Nature</option>
                <option value="Coastal & Beach">Coastal &amp; Beach</option>
                <option value="Luxury & Relaxation">Luxury &amp; Relaxation</option>
              </select>
            </div>

            {/* Best For Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                Best For
              </label>
              <select
                id="filter-bestfor-select"
                value={selectedBestFor}
                onChange={(e) => setSelectedBestFor(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] cursor-pointer"
              >
                <option value="Everything">Everything</option>
                <option value="Wildlife">Wildlife &amp; Safari</option>
                <option value="Tea Estates">Tea Estates</option>
                <option value="Surfing">Surfing &amp; Ocean</option>
                <option value="Historical Ruins">Historical Ruins</option>
                <option value="Scenic Train">Scenic Train</option>
                <option value="City Life">City Life</option>
                <option value="Culture">Culture &amp; Temples</option>
              </select>
            </div>

            {/* Duration Filter */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                Duration
              </label>
              <select
                id="filter-duration-select"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] cursor-pointer"
              >
                <option value="Any Duration">Any Duration</option>
                <option value="1-2 Days">1-2 Days</option>
                <option value="2-3 Days">2-3 Days</option>
                <option value="2-4 Days">2-4 Days</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Destinations Cards Grid matching Screen 2 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Showing {filteredDestinations.length} of {DESTINATIONS.length} Destinations
          </p>
          <button
            onClick={() => onNavigate('plan')}
            className="text-xs font-semibold text-[#0A2F24] hover:text-[#D99B35] flex items-center gap-1 cursor-pointer"
          >
            <span>Need a custom multi-destination route?</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {filteredDestinations.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8">
            <MapPin className="w-8 h-8 text-stone-400 mx-auto mb-2" />
            <h3 className="text-base font-bold text-stone-800">No destinations match this filter combination</h3>
            <p className="text-xs text-stone-500 mt-1">Try resetting your filters or selecting a different region.</p>
            <button
              onClick={resetFilters}
              className="mt-4 px-4 py-2 bg-[#0A2F24] text-white text-xs font-semibold rounded-lg"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                id={`destination-card-${dest.id}`}
                onClick={() => onSelectDestination(dest)}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1"
              >
                {/* Card Image */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                  {/* Rating / Badge */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-bold text-[#0A2F24] flex items-center gap-1 shadow-xs">
                    <Star className="w-3.5 h-3.5 fill-[#D99B35] text-[#D99B35]" />
                    <span>{dest.rating}</span>
                  </div>

                  {dest.featuredBadge && (
                    <div className="absolute top-3 left-3 w-7 h-7 rounded-full bg-[#D99B35] text-[#0A2F24] font-bold text-xs flex items-center justify-center shadow-xs">
                      {dest.featuredBadge}
                    </div>
                  )}

                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[11px] uppercase tracking-wider text-[#D99B35] font-semibold block">
                      {dest.region}
                    </span>
                    <h3 className="font-serif-display text-2xl font-bold text-white leading-tight">
                      {dest.name}
                    </h3>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                    {dest.description}
                  </p>

                  <div className="space-y-3 pt-3 border-t border-stone-100">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {dest.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-stone-100 text-stone-700 group-hover:bg-emerald-50 group-hover:text-[#0A2F24] transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs text-stone-500 pt-1">
                      <span>Ideal: {dest.suggestedDuration}</span>
                      <span className="text-[#0A2F24] font-semibold group-hover:text-[#D99B35] flex items-center gap-1 transition-colors">
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
