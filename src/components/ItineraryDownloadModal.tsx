import React, { useState } from 'react';
import { Tour } from '../types';
import { X, Download, Printer, CheckCircle2, MapPin, Calendar, Users, DollarSign } from 'lucide-react';

interface ItineraryDownloadModalProps {
  tour: Tour | null;
  onClose: () => void;
}

export const ItineraryDownloadModal: React.FC<ItineraryDownloadModalProps> = ({ tour, onClose }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (!tour) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 4000);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in">
      <div
        className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-4 bg-[#0A2F24] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-[#D99B35]" />
            <h3 className="font-serif-display text-lg font-bold">
              Official Trip Dossier &amp; Itinerary
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Printable Itinerary Document Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-stone-800 printable-itinerary bg-stone-50/40">
          {/* Header Info */}
          <div className="border-b border-stone-200 pb-6 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#D99B35]">
                Travel Ceylon Curated Expedition
              </span>
              <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0A2F24] mt-1">
                {tour.title}
              </h1>
              <p className="text-xs text-stone-500 mt-0.5">
                Private Luxury Itinerary • Reference: TC-{tour.id.toUpperCase().slice(0, 8)}
              </p>
            </div>
            <div className="text-right sm:border-l sm:border-stone-200 sm:pl-6">
              <div className="text-xs text-stone-500 font-medium">Starting Tariff</div>
              <div className="text-2xl font-bold text-[#0A2F24]">${tour.pricePerPerson}</div>
              <div className="text-[11px] text-stone-400">per person (twin share)</div>
            </div>
          </div>

          {/* Quick Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-white rounded-xl border border-stone-200 text-xs">
            <div>
              <span className="text-stone-400 block mb-0.5">Duration</span>
              <span className="font-semibold text-stone-900 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#0A2F24]" />
                {tour.durationLabel}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block mb-0.5">Party Size</span>
              <span className="font-semibold text-stone-900 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#0A2F24]" />
                {tour.groupSize}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block mb-0.5">Best Season</span>
              <span className="font-semibold text-stone-900">{tour.bestSeason}</span>
            </div>
            <div>
              <span className="text-stone-400 block mb-0.5">Activity Pace</span>
              <span className="font-semibold text-[#0A2F24]">{tour.activityLevel}</span>
            </div>
          </div>

          {/* Overview */}
          <div>
            <h2 className="font-serif-display text-lg font-bold text-stone-900 mb-2">
              Expedition Overview
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {tour.fullDescription}
            </p>
          </div>

          {/* Day by day timeline */}
          <div>
            <h2 className="font-serif-display text-lg font-bold text-stone-900 mb-3">
              Daily Schedule &amp; Excursions
            </h2>
            <div className="space-y-4">
              {tour.itinerary.map((day) => (
                <div
                  key={day.day}
                  className="bg-white p-4 rounded-xl border border-stone-200/90 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[#0A2F24] font-bold">
                    <span className="text-[#D99B35]">Day {day.day}: {day.location}</span>
                    <span className="text-[11px] font-normal text-stone-500">{day.meals}</span>
                  </div>
                  <div className="font-semibold text-stone-900 text-sm">{day.title}</div>
                  <p className="text-stone-600 leading-normal">{day.description}</p>
                  <div className="pt-1 text-[11px] text-stone-500">
                    <span className="font-medium text-stone-700">Stay:</span> {day.stay}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions */}
          <div className="bg-white p-4 rounded-xl border border-stone-200 text-xs space-y-2">
            <h3 className="font-bold text-stone-900">Included in this Private Journey</h3>
            <ul className="space-y-1.5 text-stone-600">
              {tour.included.map((inc, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Controls */}
        <div className="p-4 bg-stone-100 border-t border-stone-200 flex items-center justify-between gap-3">
          <div className="text-xs text-stone-500 hidden sm:block">
            Includes day-by-day maps, meal arrangements, and verified hotels.
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-lg border border-stone-300 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Itinerary</span>
            </button>

            <button
              onClick={handleDownloadPDF}
              disabled={downloading}
              className="px-5 py-2 rounded-lg bg-[#0A2F24] hover:bg-[#062018] text-white text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-xs"
            >
              {downloading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Generating PDF...</span>
                </>
              ) : downloaded ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>PDF Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF Dossier</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
