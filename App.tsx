import React, { useState, useEffect } from 'react';
import { PageView, Destination, Tour, Experience } from './types';
import { DESTINATIONS, TOURS, EXPERIENCES } from './data/travelData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { DestinationModal } from './components/DestinationModal';
import { ExperienceModal } from './components/ExperienceModal';
import { ItineraryDownloadModal } from './components/ItineraryDownloadModal';
import { HomeView } from './views/HomeView';
import { DestinationsView } from './views/DestinationsView';
import { ToursView } from './views/ToursView';
import { TourDetailView } from './views/TourDetailView';
import { ExperiencesView } from './views/ExperiencesView';
import { AboutView } from './views/AboutView';
import { PlanTripView } from './views/PlanTripView';
import { TravelGuideView } from './views/TravelGuideView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedTour, setSelectedTour] = useState<Tour>(TOURS[3]); // defaults to "10 Days — Island Discovery"
  const [activeDestinationModal, setActiveDestinationModal] = useState<Destination | null>(null);
  const [activeExperienceModal, setActiveExperienceModal] = useState<Experience | null>(null);
  const [downloadModalTour, setDownloadModalTour] = useState<Tour | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Prefill state for Plan Trip view
  const [prefilledBooking, setPrefilledBooking] = useState<{
    tourTitle?: string;
    tourPrice?: number;
    destinationName?: string;
    experienceTitle?: string;
  }>({});

  // Filter state passed from Home search bar to Tours
  const [tourFilterParams, setTourFilterParams] = useState<{
    destination?: string;
    duration?: string;
  }>({});

  const handleNavigate = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTour = (tour: Tour) => {
    setSelectedTour(tour);
    setCurrentPage('tour-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDestination = (dest: Destination) => {
    setActiveDestinationModal(dest);
  };

  const handleSelectExperience = (exp: Experience) => {
    setActiveExperienceModal(exp);
  };

  const handleBookTour = (tourTitle: string, tourPrice: number) => {
    setPrefilledBooking({
      tourTitle,
      tourPrice
    });
    setCurrentPage('plan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlanTripForDestination = (destName: string) => {
    setPrefilledBooking({
      destinationName: destName
    });
    setCurrentPage('plan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlanTripForExperience = (expTitle: string) => {
    setPrefilledBooking({
      experienceTitle: expTitle
    });
    setCurrentPage('plan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchWithFilters = (destination: string, duration: string) => {
    setTourFilterParams({ destination, duration });
    setCurrentPage('tours');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBF9] text-[#1E2923]">
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full pt-4">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectDestination={handleSelectDestination}
            onSelectTour={handleSelectTour}
            onSelectExperience={handleSelectExperience}
            onSearchWithFilters={handleSearchWithFilters}
          />
        )}

        {currentPage === 'destinations' && (
          <DestinationsView
            onSelectDestination={handleSelectDestination}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'tours' && (
          <ToursView
            onSelectTour={handleSelectTour}
            onNavigate={handleNavigate}
            initialDestinationFilter={tourFilterParams.destination}
            initialDurationFilter={tourFilterParams.duration}
          />
        )}

        {currentPage === 'tour-detail' && (
          <TourDetailView
            tour={selectedTour}
            onNavigate={handleNavigate}
            onOpenDownloadModal={(tour) => setDownloadModalTour(tour)}
            onBookTour={handleBookTour}
          />
        )}

        {currentPage === 'experiences' && (
          <ExperiencesView
            onSelectExperience={handleSelectExperience}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'about' && (
          <AboutView onNavigate={handleNavigate} />
        )}

        {currentPage === 'plan' && (
          <PlanTripView
            onNavigate={handleNavigate}
            prefilledTourTitle={prefilledBooking.tourTitle}
            prefilledPrice={prefilledBooking.tourPrice}
            prefilledDestination={prefilledBooking.destinationName}
            prefilledExperience={prefilledBooking.experienceTitle}
          />
        )}

        {currentPage === 'guide' && (
          <TravelGuideView onNavigate={handleNavigate} />
        )}
      </main>

      {/* Standard Ceylon Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Interactive Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectDestination={handleSelectDestination}
        onSelectTour={handleSelectTour}
        onSelectExperience={handleSelectExperience}
        onNavigate={handleNavigate}
      />

      <DestinationModal
        destination={activeDestinationModal}
        onClose={() => setActiveDestinationModal(null)}
        onPlanTripForDestination={handlePlanTripForDestination}
        onSelectTour={handleSelectTour}
        relatedTours={TOURS.filter(
          (t) =>
            activeDestinationModal &&
            (t.fullDescription.toLowerCase().includes(activeDestinationModal.name.toLowerCase()) ||
              t.title.toLowerCase().includes(activeDestinationModal.name.toLowerCase()))
        )}
      />

      <ExperienceModal
        experience={activeExperienceModal}
        onClose={() => setActiveExperienceModal(null)}
        onPlanTrip={handlePlanTripForExperience}
      />

      <ItineraryDownloadModal
        tour={downloadModalTour}
        onClose={() => setDownloadModalTour(null)}
      />
    </div>
  );
}
