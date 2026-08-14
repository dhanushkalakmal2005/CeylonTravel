export type PageView = 
  | 'home'
  | 'destinations'
  | 'tours'
  | 'tour-detail'
  | 'experiences'
  | 'about'
  | 'plan'
  | 'guide';

export interface Destination {
  id: string;
  name: string;
  region: 'Central Highlands' | 'Southern Coast' | 'Cultural Triangle' | 'Western Province' | 'Eastern Province' | 'Northern Province';
  travelStyle: 'Cultural & Heritage' | 'Adventure & Nature' | 'Coastal & Beach' | 'Luxury & Relaxation';
  bestFor: 'Wildlife' | 'Tea Estates' | 'Surfing' | 'Historical Ruins' | 'Ayurveda' | 'City Life' | 'Culture' | 'Scenic Train';
  description: string;
  fullDescription: string;
  tags: string[];
  image: string;
  featuredBadge?: string;
  rating: number;
  bestSeason: string;
  suggestedDuration: string;
  highlights: string[];
}

export interface TourItineraryDay {
  day: number;
  title: string;
  location: string;
  description: string;
  highlights: string[];
  meals: string;
  stay: string;
  image?: string;
}

export interface Tour {
  id: string;
  title: string;
  category: 'CULTURAL' | 'LUXURY' | 'WILDLIFE' | 'ADVENTURE' | 'HONEYMOON' | 'FAMILY' | 'BEACH' | 'NATURE';
  durationDays: number;
  durationLabel: string;
  pricePerPerson: number;
  rating: number;
  reviewCount: number;
  isCuratorsPick?: boolean;
  isPremium?: boolean;
  image: string;
  shortDescription: string;
  fullDescription: string;
  groupSize: string;
  bestSeason: string;
  activityLevel: 'Easy' | 'Moderate' | 'Challenging';
  included: string[];
  excluded: string[];
  itinerary: TourItineraryDay[];
  accommodations: {
    name: string;
    type: string;
    location: string;
    image: string;
    rating: number;
  }[];
}

export interface Experience {
  id: string;
  title: string;
  category: string;
  badge?: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  duration: string;
  location: string;
  bestTime: string;
  highlights: string[];
  gridSpan?: string; // for bento layout
}

export interface PlanTripFormData {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  travelDates: string;
  travelersCount: string;
  travelStyles: string[];
  budget: string;
  specialRequests: string;
}

export interface GuideArticle {
  id: string;
  title: string;
  category: 'Seasons & Weather' | 'Visa & Entry' | 'Culture & Etiquette' | 'Food & Tea' | 'Packing & Essentials';
  summary: string;
  icon: string;
  content: string[];
  tips: string[];
}
