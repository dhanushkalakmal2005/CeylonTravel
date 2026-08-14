import React, { useState } from 'react';
import { TOURS } from '../data/travelData';
import { Tour, PageView } from '../types';
import { Search, Compass, Star, ArrowRight, Filter, Calendar, DollarSign } from 'lucide-react';

interface ToursViewProps {
  onSelectTour: (tour: Tour) => void;
  onNavigate: (page: PageView) => void;
  initialDestinationFilter?: string;
  initialDurationFilter?: string;
}

export const ToursView: React.FC<ToursViewProps> = ({
  onSelectTour,
  onNavigate,
  initialDestinationFilter = '',
  initialDurationFilter = ''
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All Tours');
  const [destinationFilter, setDestinationFilter] = useState<string>(initialDestinationFilter);
  const [durationFilter, setDurationFilter] = useState<string>(initialDurationFilter);
  const [budgetFilter, setBudgetFilter] = useState<string>('Any Budget');
  const [styleFilter, setStyleFilter] = useState<string>('All Styles');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const categories = [
    'All Tours',
    'Cultural',
    'Adventure',
    'Wildlife',
    'Honeymoon',
    'Family',
    'Luxury',
    'Beach',
    'Nature'
  ];

  const filteredTours = TOURS.filter((tour) => {
    // Category pill filter
    if (activeCategory !== 'All Tours') {
      if (tour.category.toUpperCase() !== activeCategory.toUpperCase()) {
        // loose match for Honeymoon/Family/Nature
        if (activeCategory === 'Honeymoon' && tour.category !== 'LUXURY') return false;
        if (activeCategory === 'Family' && tour.category !== 'CULTURAL') return false;
        if (activeCategory === 'Nature' && tour.category !== 'WILDLIFE' && tour.category !== 'ADVENTURE') return false;
        if (activeCategory === 'Beach' && tour.category !== 'ADVENTURE' && tour.category !== 'LUXURY') return false;
      }
    }

    // Destination filter
    if (destinationFilter && !tour.fullDescription.toLowerCase().includes(destinationFilter.toLowerCase()) && !tour.title.toLowerCase().includes(destinationFilter.toLowerCase())) {
      return false;
    }

    // Duration filter
    if (durationFilter) {
      const days = parseInt(durationFilter, 10);
      if (!isNaN(days)) {
        if (days === 5 && tour.durationDays > 6) return false;
        if (days === 7 && (tour.durationDays < 7 || tour.durationDays > 8)) return false;
        if (days === 10 && tour.durationDays < 9) return false;
      }
    }

    // Budget filter
    if (budgetFilter !== 'Any Budget') {
      if (budgetFilter === 'Under $1,500' && tour.pricePerPerson > 1500) return false;
      if (budgetFilter === '$1,500 - $3,000' && (tour.pricePerPerson < 1500 || tour.pricePerPerson > 3000)) return false;
      if (budgetFilter === '$3,000+' && tour.pricePerPerson < 3000) return false;
    }

    // Style filter
    if (styleFilter !== 'All Styles') {
      if (tour.category.toUpperCase() !== styleFilter.toUpperCase()) return false;
    }

    return true;
  });

  return (
    <div className="space-y-10 pb-16">
      {/* Header section matching Screen 3 */}
      <div className="text-center max-w-3xl mx-auto space-y-3 pt-2">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#0A2F24]/10 text-[#0A2F24]">
          Bespoke Expeditions
        </span>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A2F24]">
          Find Your Perfect Sri Lankan Journey
        </h1>
        <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
          Discover curated itineraries designed by local experts. From misty tea plantations to pristine shores, your expedition begins here.
        </p>
      </div>

      {/* Filter / Search Widget matching Screen 3 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-stone-200 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-center">
            {/* Where to */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                Where to?
              </label>
              <input
                id="tour-search-dest-input"
                type="text"
                placeholder="e.g. Yala, Ella, Sigiriya"
                value={destinationFilter}
                onChange={(e) => setDestinationFilter(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-800 placeholder-stone-400 focus:outline-hidden focus:border-[#0A2F24]"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                Duration
              </label>
              <select
                id="tour-search-duration-select"
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] cursor-pointer"
              >
                <option value="">Any Duration</option>
                <option value="5">Short (3-5 Days)</option>
                <option value="7">Week (7-8 Days)</option>
                <option value="10">Grand (10+ Days)</option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                Budget
              </label>
              <select
                id="tour-search-budget-select"
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] cursor-pointer"
              >
                <option value="Any Budget">Any Budget</option>
                <option value="Under $1,500">Under $1,500</option>
                <option value="$1,500 - $3,000">$1,500 - $3,000</option>
                <option value="$3,000+">$3,000+ (Luxury)</option>
              </select>
            </div>

            {/* Travel Style */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                Travel Style
              </label>
              <select
                id="tour-search-style-select"
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] cursor-pointer"
              >
                <option value="All Styles">All Styles</option>
                <option value="CULTURAL">Cultural &amp; Heritage</option>
                <option value="LUXURY">Luxury &amp; Comfort</option>
                <option value="WILDLIFE">Wildlife &amp; Safari</option>
                <option value="ADVENTURE">Adventure &amp; Surf</option>
              </select>
            </div>

            {/* Submit button */}
            <div className="sm:col-span-2 lg:col-span-1 lg:self-end">
              <button
                id="tour-filter-apply-btn"
                onClick={() => {}}
                className="w-full bg-[#0A2F24] hover:bg-[#062018] text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#D99B35]" />
                <span>Search Tours</span>
              </button>
            </div>
          </div>

          {/* Category Pill Filters matching Screen 3 */}
          <div className="mt-6 pt-5 border-t border-stone-100 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  id={`cat-pill-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0A2F24] text-white border-[#0A2F24] shadow-xs'
                      : 'bg-stone-50 text-stone-700 border-stone-200/80 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tour Cards Grid matching Screen 3 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">
            Showing {filteredTours.length} Curated Itineraries
          </span>
          <button
            onClick={() => onNavigate('plan')}
            className="text-xs font-semibold text-[#0A2F24] hover:text-[#D99B35] flex items-center gap-1 cursor-pointer"
          >
            <span>Need a custom itinerary duration?</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {filteredTours.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8">
            <Compass className="w-8 h-8 text-stone-400 mx-auto mb-2" />
            <h3 className="text-base font-bold text-stone-800">No tours match your current criteria</h3>
            <p className="text-xs text-stone-500 mt-1">Try broadening your search or resetting category filters.</p>
            <button
              onClick={() => {
                setActiveCategory('All Tours');
                setDestinationFilter('');
                setDurationFilter('');
                setBudgetFilter('Any Budget');
                setStyleFilter('All Styles');
              }}
              className="mt-4 px-4 py-2 bg-[#0A2F24] text-white text-xs font-semibold rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredTours.map((tour) => (
              <div
                key={tour.id}
                id={`tour-card-${tour.id}`}
                onClick={() => onSelectTour(tour)}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1"
              >
                {/* Tour Hero Photo */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    {tour.isCuratorsPick && (
                      <span className="bg-[#D99B35] text-[#0A2F24] font-bold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full shadow-xs">
                        Curator's Pick
                      </span>
                    )}
                    {tour.isPremium && (
                      <span className="bg-white/90 text-[#0A2F24] font-bold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full shadow-xs">
                        Signature
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-bold text-[#0A2F24] flex items-center gap-1 shadow-xs">
                    <Star className="w-3.5 h-3.5 fill-[#D99B35] text-[#D99B35]" />
                    <span>{tour.rating}</span>
                  </div>

                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs text-white text-xs font-semibold px-2.5 py-1 rounded-lg">
                    {tour.durationLabel}
                  </div>
                </div>

                {/* Tour Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-[#D99B35] block mb-1">
                      {tour.category}
                    </span>
                    <h3 className="font-serif-display text-xl font-bold text-stone-900 group-hover:text-[#0A2F24] transition-colors leading-snug">
                      {tour.title}
                    </h3>
                    <p className="text-xs text-stone-600 mt-2 line-clamp-3 leading-relaxed">
                      {tour.shortDescription}
                    </p>
                  </div>

                  {/* Card Price & Action Arrow */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-stone-400 block font-medium">From</span>
                      <div className="text-lg font-bold text-[#0A2F24]">
                        ${tour.pricePerPerson}{' '}
                        <span className="text-xs font-normal text-stone-500">/pp</span>
                      </div>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-[#0A2F24] text-white flex items-center justify-center group-hover:bg-[#D99B35] group-hover:text-[#0A2F24] transition-colors shadow-xs">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination matching Screen 3 */}
        <div className="mt-12 flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-semibold text-stone-600 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Previous
          </button>
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              onClick={() => setCurrentPage(num)}
              className={`w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                currentPage === num
                  ? 'bg-[#0A2F24] text-white font-bold'
                  : 'border border-stone-200 text-stone-700 hover:bg-stone-50'
              }`}
            >
              {num}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}
            disabled={currentPage === 3}
            className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-semibold text-stone-600 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
