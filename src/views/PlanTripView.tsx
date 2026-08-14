import React, { useState, useEffect } from 'react';
import { PlanTripFormData, PageView } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Calendar, 
  Users, 
  DollarSign, 
  RotateCcw 
} from 'lucide-react';

interface PlanTripViewProps {
  onNavigate: (page: PageView) => void;
  prefilledTourTitle?: string;
  prefilledPrice?: number;
  prefilledDestination?: string;
  prefilledExperience?: string;
}

export const PlanTripView: React.FC<PlanTripViewProps> = ({
  onNavigate,
  prefilledTourTitle,
  prefilledPrice,
  prefilledDestination,
  prefilledExperience
}) => {
  const [formData, setFormData] = useState<PlanTripFormData>({
    fullName: '',
    email: '',
    phone: '',
    country: 'United States',
    travelDates: '',
    travelersCount: '2 (Couple)',
    travelStyles: ['Luxury & Wellness', 'Culture & Heritage'],
    budget: '$2,500 - $5,000 (Premium)',
    specialRequests: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState('');

  useEffect(() => {
    if (prefilledTourTitle) {
      setFormData((prev) => ({
        ...prev,
        specialRequests: `Interested in booking the "${prefilledTourTitle}" tour package (Est. $${prefilledPrice || 4200}/pp). Please include custom extensions.`
      }));
    } else if (prefilledDestination) {
      setFormData((prev) => ({
        ...prev,
        specialRequests: `I would like my itinerary to specifically include ${prefilledDestination} and surrounding attractions.`
      }));
    } else if (prefilledExperience) {
      setFormData((prev) => ({
        ...prev,
        specialRequests: `Interested in featuring the "${prefilledExperience}" experience in our bespoke Sri Lankan journey.`
      }));
    }
  }, [prefilledTourTitle, prefilledPrice, prefilledDestination, prefilledExperience]);

  const travelStyleOptions = [
    'Luxury & Wellness',
    'Adventure & Wildlife',
    'Culture & Heritage',
    'Beach & Relaxation',
    'Culinary & Wine',
    'Photography & Nature'
  ];

  const toggleStyle = (style: string) => {
    if (formData.travelStyles.includes(style)) {
      setFormData({
        ...formData,
        travelStyles: formData.travelStyles.filter((s) => s !== style)
      });
    } else {
      setFormData({
        ...formData,
        travelStyles: [...formData.travelStyles, style]
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setReferenceId(`TC-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitted(true);
      window.scrollTo({ top: 100, behavior: 'smooth' });
    }, 1000);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      country: 'United States',
      travelDates: '',
      travelersCount: '2 (Couple)',
      travelStyles: ['Luxury & Wellness', 'Culture & Heritage'],
      budget: '$2,500 - $5,000 (Premium)',
      specialRequests: ''
    });
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Banner matching Screen 7 */}
      <div className="text-center max-w-3xl mx-auto space-y-3 pt-2">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#D99B35]/20 text-[#0A2F24]">
          Bespoke Concierge
        </span>
        <h1 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A2F24]">
          Let's Plan Your Sri Lankan Adventure
        </h1>
        <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
          Tell us your travel dreams, and our curators will craft a bespoke itinerary just for you.
        </p>
      </div>

      {/* Main Two-Column Layout matching Screen 7 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (Get in Touch & Quote Photo Card) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Get In Touch Card */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm space-y-5">
              <h3 className="font-serif-display text-xl font-bold text-[#0A2F24]">
                Get in Touch
              </h3>

              <div className="space-y-4 text-xs">
                {/* WhatsApp */}
                <div className="flex items-start gap-3 p-3 bg-emerald-50/60 rounded-xl border border-emerald-100">
                  <div className="w-8 h-8 rounded-full bg-[#0A2F24] text-[#D99B35] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-stone-900 block text-xs">WhatsApp Us</span>
                    <a
                      href="https://wa.me/94771234567"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#0A2F24] font-semibold hover:underline block"
                    >
                      +94 77 123 4567
                    </a>
                    <span className="text-[11px] text-stone-500">Available 24/7 for quick responses</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200/70">
                  <div className="w-8 h-8 rounded-full bg-[#0A2F24] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-stone-900 block text-xs">Email Us</span>
                    <a
                      href="mailto:hello@travelceylon.com"
                      className="text-[#0A2F24] font-semibold hover:underline block"
                    >
                      hello@travelceylon.com
                    </a>
                    <span className="text-[11px] text-stone-500">Expect a reply within 24 hours</span>
                  </div>
                </div>

                {/* Headquarters */}
                <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200/70">
                  <div className="w-8 h-8 rounded-full bg-[#0A2F24] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-stone-900 block text-xs">Headquarters</span>
                    <p className="text-stone-700 font-medium">
                      124 Galle Road, Colombo 03, Sri Lanka
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Photo Card with Quote Overlay matching Screen 7 */}
            <div className="relative rounded-3xl overflow-hidden shadow-lg h-72 sm:h-80">
              <img
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80"
                alt="Morning Tea Cup Overlooking Ceylon Hills"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="text-[#D99B35] font-serif-display text-4xl leading-none">“</span>
                <p className="font-serif-display italic text-base sm:text-lg text-white leading-snug">
                  Travel is the only thing you buy that makes you richer.
                </p>
                <span className="text-[11px] text-stone-300 uppercase tracking-wider block pt-1">
                  — Anonymous
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (Form or Success State) */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-xl space-y-6 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#0A2F24] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9 text-[#0A2F24]" />
                </div>

                <div className="text-center space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#D99B35]">
                    Request Received
                  </span>
                  <h2 className="font-serif-display text-3xl font-bold text-[#0A2F24]">
                    Ayubowan, {formData.fullName}!
                  </h2>
                  <p className="text-stone-600 text-sm max-w-md mx-auto">
                    Your bespoke Sri Lankan itinerary request has been submitted to our senior travel designers.
                  </p>
                </div>

                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 text-xs space-y-2 max-w-md mx-auto">
                  <div className="flex justify-between py-1 border-b border-stone-200/60">
                    <span className="text-stone-500">Booking Reference:</span>
                    <span className="font-bold text-[#0A2F24]">{referenceId}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-stone-200/60">
                    <span className="text-stone-500">Travelers:</span>
                    <span className="font-semibold text-stone-900">{formData.travelersCount}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-stone-200/60">
                    <span className="text-stone-500">Estimated Dates:</span>
                    <span className="font-semibold text-stone-900">{formData.travelDates || 'Flexible'}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-stone-500">Budget Range:</span>
                    <span className="font-semibold text-stone-900">{formData.budget}</span>
                  </div>
                </div>

                <div className="text-center text-xs text-stone-500">
                  We will contact you at <span className="font-semibold text-stone-800">{formData.email}</span> within 24 hours with your preliminary proposal.
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-50 flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Submit Another Request</span>
                  </button>
                  <button
                    onClick={() => onNavigate('tours')}
                    className="px-5 py-2.5 rounded-xl bg-[#0A2F24] text-white text-xs font-semibold hover:bg-[#062018] cursor-pointer"
                  >
                    Browse More Tours
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-stone-200 shadow-xl space-y-8"
              >
                {/* 1. Your Details */}
                <div className="space-y-4">
                  <h3 className="font-serif-display text-xl font-bold text-[#0A2F24] pb-2 border-b border-stone-100 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0A2F24] text-white text-xs flex items-center justify-center font-sans font-bold">
                      1
                    </span>
                    <span>Your Details</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        id="plan-fullname-input"
                        type="text"
                        required
                        placeholder="Jane Doe"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] focus:ring-1 focus:ring-[#0A2F24]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        id="plan-email-input"
                        type="email"
                        required
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] focus:ring-1 focus:ring-[#0A2F24]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        id="plan-phone-input"
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] focus:ring-1 focus:ring-[#0A2F24]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Country of Residence
                      </label>
                      <select
                        id="plan-country-select"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] cursor-pointer"
                      >
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Australia">Australia</option>
                        <option value="Germany">Germany</option>
                        <option value="France">France</option>
                        <option value="Canada">Canada</option>
                        <option value="Singapore">Singapore</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="Other">Other Country</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Your Journey */}
                <div className="space-y-4">
                  <h3 className="font-serif-display text-xl font-bold text-[#0A2F24] pb-2 border-b border-stone-100 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0A2F24] text-white text-xs flex items-center justify-center font-sans font-bold">
                      2
                    </span>
                    <span>Your Journey</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Expected Travel Dates
                      </label>
                      <input
                        id="plan-dates-input"
                        type="text"
                        placeholder="e.g., Nov 2024 (approx 14 days)"
                        value={formData.travelDates}
                        onChange={(e) => setFormData({ ...formData, travelDates: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Number of Travelers
                      </label>
                      <select
                        id="plan-travelers-select"
                        value={formData.travelersCount}
                        onChange={(e) => setFormData({ ...formData, travelersCount: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] cursor-pointer"
                      >
                        <option value="1 (Solo Traveler)">1 (Solo Traveler)</option>
                        <option value="2 (Couple)">2 (Couple)</option>
                        <option value="Small Group (3-5)">Small Group (3-5)</option>
                        <option value="Family with Children (4+)">Family with Children (4+)</option>
                        <option value="Large Group (6+)">Large Group (6+)</option>
                      </select>
                    </div>
                  </div>

                  {/* Travel Style Preferences Pill chips */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-2">
                      Travel Style Preferences (Select all that apply)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {travelStyleOptions.map((style) => {
                        const isSelected = formData.travelStyles.includes(style);
                        return (
                          <button
                            type="button"
                            key={style}
                            onClick={() => toggleStyle(style)}
                            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                              isSelected
                                ? 'bg-[#0A2F24] text-white border-[#0A2F24] shadow-xs'
                                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                            }`}
                          >
                            {style}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 3. Additional Information */}
                <div className="space-y-4">
                  <h3 className="font-serif-display text-xl font-bold text-[#0A2F24] pb-2 border-b border-stone-100 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0A2F24] text-white text-xs flex items-center justify-center font-sans font-bold">
                      3
                    </span>
                    <span>Additional Information</span>
                  </h3>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Estimated Budget (Per Person, Excluding Flights)
                    </label>
                    <select
                      id="plan-budget-select"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm text-stone-800 focus:outline-hidden focus:border-[#0A2F24] cursor-pointer"
                    >
                      <option value="$1,500 - $2,500 (Standard Comfort)">$1,500 - $2,500 (Standard Comfort)</option>
                      <option value="$2,500 - $5,000 (Premium)">$2,500 - $5,000 (Premium)</option>
                      <option value="$5,000 - $8,000+ (Ultra Luxury)">$5,000 - $8,000+ (Ultra Luxury)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Tell us about your dream trip
                    </label>
                    <textarea
                      id="plan-requests-textarea"
                      rows={4}
                      placeholder="Are there any specific places you want to visit? Celebrating a special occasion? Any dietary requirements?"
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3.5 text-sm text-stone-800 placeholder-stone-400 focus:outline-hidden focus:border-[#0A2F24]"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-2 space-y-3">
                  <button
                    id="plan-submit-itinerary-btn"
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#D99B35] hover:bg-[#C88D2B] text-[#0A2F24] font-bold py-4 px-6 rounded-xl text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#0A2F24] border-t-transparent rounded-full animate-spin" />
                        <span>Curating Your Itinerary...</span>
                      </>
                    ) : (
                      <>
                        <span>Request Your Itinerary</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-stone-500">
                    By submitting this form, you agree to our privacy policy. We'll get back to you within 24 hours.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
