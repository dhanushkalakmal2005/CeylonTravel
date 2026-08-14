import React from 'react';
import { Experience } from '../types';
import { X, MapPin, Clock, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

interface ExperienceModalProps {
  experience: Experience | null;
  onClose: () => void;
  onPlanTrip: (experienceTitle: string) => void;
}

export const ExperienceModal: React.FC<ExperienceModalProps> = ({
  experience,
  onClose,
  onPlanTrip
}) => {
  if (!experience) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Hero Image */}
        <div className="relative h-60 w-full shrink-0">
          <img
            src={experience.image}
            alt={experience.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#D99B35] text-[#0A2F24] mb-1.5">
              {experience.badge || experience.category}
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-white">
              {experience.title}
            </h2>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          <div className="grid grid-cols-3 gap-2 p-3 bg-stone-50 rounded-xl border border-stone-200/80 text-xs">
            <div>
              <span className="text-stone-500 block mb-0.5">Location</span>
              <span className="font-semibold text-stone-900 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#0A2F24] shrink-0" />
                <span className="truncate">{experience.location}</span>
              </span>
            </div>
            <div>
              <span className="text-stone-500 block mb-0.5">Duration</span>
              <span className="font-semibold text-stone-900 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#0A2F24] shrink-0" />
                <span className="truncate">{experience.duration}</span>
              </span>
            </div>
            <div>
              <span className="text-stone-500 block mb-0.5">Best Season</span>
              <span className="font-semibold text-stone-900 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#0A2F24] shrink-0" />
                <span className="truncate">{experience.bestTime}</span>
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 mb-2 font-sans">
              The Experience
            </h3>
            <p className="text-stone-700 text-sm leading-relaxed">
              {experience.fullDesc}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-900 mb-2.5 font-sans">
              Experience Highlights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {experience.highlights.map((h, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-xs text-stone-700 bg-stone-50 p-2.5 rounded-lg border border-stone-200/60"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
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
            onClick={() => {
              onPlanTrip(experience.title);
              onClose();
            }}
            className="bg-[#D99B35] hover:bg-[#C88D2B] text-[#0A2F24] text-xs font-bold px-5 py-2.5 rounded-lg flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Add Experience to My Trip</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
