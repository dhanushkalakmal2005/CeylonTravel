import React, { useState, useEffect } from 'react';
import { DESTINATIONS, TOURS, EXPERIENCES } from '../data/travelData';
import { Destination, Tour, Experience, PageView } from '../types';
import { Search, X, MapPin, Compass, Sparkles, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDestination: (dest: Destination) => void;
  onSelectTour: (tour: Tour) => void;
  onSelectExperience: (exp: Experience) => void;
  onNavigate: (page: PageView) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectDestination,
  onSelectTour,
  onSelectExperience,
  onNavigate
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredDestinations = DESTINATIONS.filter(
    (d) =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.description.toLowerCase().includes(query.toLowerCase()) ||
      d.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
      d.region.toLowerCase().includes(query.toLowerCase())
  );

  const filteredTours = TOURS.filter(
    (t) =>
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      t.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
      t.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredExperiences = EXPERIENCES.filter(
    (e) =>
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
      e.category.toLowerCase().includes(query.toLowerCase())
  );

  const totalResults = filteredDestinations.length + filteredTours.length + filteredExperiences.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="p-4 border-b border-stone-200 flex items-center gap-3 bg-stone-50">
          <Search className="w-5 h-5 text-stone-400 shrink-0" />
          <input
            id="global-search-input"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Sigiriya, Ella train, Yala safari, beaches, or tours..."
            className="w-full bg-transparent text-stone-800 text-base placeholder-stone-400 focus:outline-hidden"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-stone-400 hover:text-stone-600 p-1"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-semibold text-stone-600 hover:bg-stone-200 rounded-md transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="p-4 overflow-y-auto space-y-6 divide-y divide-stone-100">
          {/* Quick Filter Prompts */}
          {!query && (
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-wider font-semibold text-stone-400">
                Popular Searches
              </div>
              <div className="flex flex-wrap gap-2">
                {['Sigiriya Rock', 'Nine Arch Bridge', 'Tea Country', 'Yala Leopards', 'Galle Fort', 'Blue Whales', 'Ayurveda'].map(
                  (tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-3 py-1.5 rounded-full text-xs bg-stone-100 hover:bg-emerald-50 hover:text-[#0A2F24] text-stone-700 transition-colors cursor-pointer border border-stone-200/60"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {/* Destinations Section */}
          {filteredDestinations.length > 0 && (
            <div className="pt-4 first:pt-0 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0A2F24]" />
                  Destinations ({filteredDestinations.length})
                </span>
                <button
                  onClick={() => {
                    onNavigate('destinations');
                    onClose();
                  }}
                  className="text-emerald-800 hover:underline flex items-center gap-1 text-[11px]"
                >
                  View all <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredDestinations.slice(0, 4).map((dest) => (
                  <div
                    key={dest.id}
                    onClick={() => {
                      onSelectDestination(dest);
                      onClose();
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-stone-50 transition-colors border border-transparent hover:border-stone-200 cursor-pointer group"
                  >
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-stone-900 group-hover:text-[#0A2F24] truncate">
                        {dest.name}
                      </div>
                      <div className="text-xs text-stone-500 truncate">{dest.region}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tours Section */}
          {filteredTours.length > 0 && (
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#D99B35]" />
                  Curated Tours ({filteredTours.length})
                </span>
                <button
                  onClick={() => {
                    onNavigate('tours');
                    onClose();
                  }}
                  className="text-emerald-800 hover:underline flex items-center gap-1 text-[11px]"
                >
                  View all <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-2">
                {filteredTours.slice(0, 3).map((tour) => (
                  <div
                    key={tour.id}
                    onClick={() => {
                      onSelectTour(tour);
                      onClose();
                    }}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-stone-50 border border-transparent hover:border-stone-200 cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={tour.image}
                        alt={tour.title}
                        className="w-14 h-14 rounded-lg object-cover shrink-0"
                      />
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#D99B35]">
                          {tour.category} • {tour.durationLabel}
                        </div>
                        <div className="font-medium text-sm text-stone-900 group-hover:text-[#0A2F24]">
                          {tour.title}
                        </div>
                        <div className="text-xs text-stone-500">From ${tour.pricePerPerson} / person</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#0A2F24] group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Experiences Section */}
          {filteredExperiences.length > 0 && (
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                  Experiences ({filteredExperiences.length})
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredExperiences.slice(0, 4).map((exp) => (
                  <div
                    key={exp.id}
                    onClick={() => {
                      onSelectExperience(exp);
                      onClose();
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-stone-50 transition-colors border border-transparent hover:border-stone-200 cursor-pointer group"
                  >
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-stone-900 group-hover:text-[#0A2F24] truncate">
                        {exp.title}
                      </div>
                      <div className="text-xs text-stone-500 truncate">{exp.category}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {query && totalResults === 0 && (
            <div className="py-12 text-center text-stone-500">
              <p className="text-sm">No matches found for "{query}".</p>
              <p className="text-xs text-stone-400 mt-1">
                Try searching for 'Safari', 'Ella', 'Tea', or 'Colombo'.
              </p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-stone-50 border-t border-stone-200 text-xs text-stone-500 flex items-center justify-between">
          <span>Travel Ceylon Interactive Search</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
};
