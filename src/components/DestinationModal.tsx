import React from 'react';
import { Destination, Tour } from '../types';
import { X, MapPin, Calendar, Clock, Star, ArrowRight, CheckCircle2 } from 'lucide-react';

interface DestinationModalProps {
  destination: Destination | null;
  onClose: () => void;
  onPlanTripForDestination: (destName: string) => void;
  onSelectTour: (tour: Tour) => void;
  relatedTours: Tour[];
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  onClose,
  onPlanTripForDestination,
  onSelectTour,
  relatedTours
}) => {
  if (!destination) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div
        className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Hero Image */}
        <div className="relative h-64 sm:h-72 w-full shrink-0">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D99B35] mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{destination.region}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-white">
                <Star className="w-3.5 h-3.5 fill-[#D99B35] text-[#D99B35]" />
                {destination.rating}
              </span>
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-white">
              {destination.name}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 bg-stone-50 rounded-xl border border-stone-200/80 text-xs">
            <div>
              <span className="text-stone-500 block mb-0.5 font-medium">Best Season</span>
              <span className="font-semibold text-stone-900 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#0A2F24]" />
                {destination.bestSeason}
              </span>
            </div>
            <div>
              <span className="text-stone-500 block mb-0.5 font-medium">Ideal Duration</span>
              <span className="font-semibold text-stone-900 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#0A2F24]" />
                {destination.suggestedDuration}
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-stone-500 block mb-0.5 font-medium">Travel Archetype</span>
              <span className="font-semibold text-[#0A2F24]">{destination.travelStyle}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 mb-2 font-sans">
              About {destination.name}
            </h3>
            <p className="text-stone-700 text-sm leading-relaxed">
              {destination.fullDescription}
            </p>
          </div>

          {/* Key Highlights */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 mb-2.5 font-sans">
              Key Highlights &amp; Landmarks
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {destination.highlights.map((h, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-xs text-stone-700 bg-stone-50/80 p-2.5 rounded-lg border border-stone-200/60"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0A2F24] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Related Tours */}
          {relatedTours.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 mb-2.5 font-sans">
                Itineraries Featuring {destination.name}
              </h3>
              <div className="space-y-2">
                {relatedTours.slice(0, 2).map((tour) => (
                  <div
                    key={tour.id}
                    onClick={() => {
                      onSelectTour(tour);
                      onClose();
                    }}
                    className="flex items-center justify-between p-3 rounded-xl border border-stone-200 hover:border-[#0A2F24] hover:bg-stone-50 cursor-pointer transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={tour.image}
                        alt={tour.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <div className="text-xs font-semibold text-[#D99B35]">
                          {tour.category} • {tour.durationLabel}
                        </div>
                        <div className="text-sm font-medium text-stone-900 group-hover:text-[#0A2F24]">
                          {tour.title}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-stone-700">
                      From ${tour.pricePerPerson}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
          >
            Close
          </button>
          <button
            id={`modal-plan-for-${destination.id}`}
            onClick={() => {
              onPlanTripForDestination(destination.name);
              onClose();
            }}
            className="bg-[#0A2F24] hover:bg-[#062018] text-white text-xs font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Include {destination.name} in My Trip</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
