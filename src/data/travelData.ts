import { Destination, Tour, Experience, GuideArticle } from '../types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'colombo',
    name: 'Colombo',
    region: 'Western Province',
    travelStyle: 'Luxury & Relaxation',
    bestFor: 'City Life',
    description: 'The vibrant commercial capital, blending colonial heritage with modern luxury.',
    fullDescription: 'Colombo is a bustling metropolis that seamlessly juxtaposes grand Portuguese, Dutch, and British colonial mansions with gleaming oceanfront skyscrapers, high-end rooftop lounges, and atmospheric spice markets in Pettah. Enjoy sunset strolls along Galle Face Green with local street food.',
    tags: ['City Life', 'Dining', 'Colonial'],
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    bestSeason: 'Year-Round (Best Nov - Apr)',
    suggestedDuration: '1-2 Days',
    highlights: ['Galle Face Green sunset', 'National Museum of Colombo', 'Old Dutch Hospital dining precinct', 'Lotus Tower observation deck', 'Pettah floating market']
  },
  {
    id: 'kandy',
    name: 'Kandy',
    region: 'Central Highlands',
    travelStyle: 'Cultural & Heritage',
    bestFor: 'Culture',
    description: 'The cultural heart of Sri Lanka, home to sacred relics and serene lakes.',
    fullDescription: 'Nestled amidst misty green hills and surrounding a tranquil lake, Kandy is the last royal capital of Sri Lanka. It houses the venerated Temple of the Sacred Tooth Relic (Sri Dalada Maligawa), lush royal botanical gardens, and centuries-old Kandyan drumming and fire-walking traditions.',
    tags: ['Culture', 'Heritage', 'Sacred'],
    image: 'https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=900&q=80',
    featuredBadge: 'C',
    rating: 4.9,
    bestSeason: 'Dec - Apr & Jul - Aug (Esala Perahera)',
    suggestedDuration: '2-3 Days',
    highlights: ['Temple of the Sacred Tooth Relic', 'Royal Botanical Gardens Peradeniya', 'Kandy Lake scenic walk', 'Traditional Kandyan dance performances', 'Udawatta Kele Sanctuary']
  },
  {
    id: 'ella',
    name: 'Ella',
    region: 'Central Highlands',
    travelStyle: 'Adventure & Nature',
    bestFor: 'Scenic Train',
    description: 'A picturesque hill town famous for tea estates, hiking trails, and the Nine Arch Bridge.',
    fullDescription: 'Ella is a bohemian highland sanctuary surrounded by cascading waterfalls, emerald tea plantations, and panoramic mountain passes. Hike to Little Adams Peak or Ella Rock for sunrise views, and watch the legendary blue train glide across the iconic Nine Arch Bridge.',
    tags: ['Adventure', 'Nature', 'Hikes'],
    image: 'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=900&q=80',
    rating: 4.95,
    bestSeason: 'Jan - May',
    suggestedDuration: '2-4 Days',
    highlights: ['Nine Arch Bridge & Train Spotting', 'Little Adams Peak Sunrise Hike', 'Ravana Falls & Cave', 'Demodara Loop', 'Tea Factory & Tasting Tours']
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    region: 'Cultural Triangle',
    travelStyle: 'Cultural & Heritage',
    bestFor: 'Historical Ruins',
    description: 'An ancient rock fortress rising dramatically from the central plains.',
    fullDescription: 'Sigiriya (Lion Rock) is a 5th-century masterpiece of ancient urban planning, architecture, and engineering built by King Kashyapa. Climb through the monumental lion paws to discover preserved colorful frescoes, mirror walls, and landscaped water gardens.',
    tags: ['History', 'Iconic', 'UNESCO'],
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=900&q=80',
    rating: 4.98,
    bestSeason: 'Nov - Apr',
    suggestedDuration: '1-2 Days',
    highlights: ['Sigiriya Lion Rock Fortress', 'Ancient Frescoes & Mirror Wall', 'Pidurangala Rock Sunrise viewpoint', 'Sigiriya Royal Water Gardens', 'Minneriya Elephant Gathering nearby']
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    region: 'Central Highlands',
    travelStyle: 'Luxury & Relaxation',
    bestFor: 'Tea Estates',
    description: 'Known as "Little England", a cool retreat amidst rolling tea plantations.',
    fullDescription: 'Perched at 1,868 meters above sea level, Nuwara Eliya boasts a crisp temperate climate, Tudor-style heritage bungalows, manicured rose gardens, and vast carpets of world-renowned Ceylon tea estates. Enjoy classic high tea in historical colonial grand hotels.',
    tags: ['Cool Climate', 'Tea', 'Highlands'],
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=900&q=80',
    rating: 4.88,
    bestSeason: 'Feb - May',
    suggestedDuration: '2-3 Days',
    highlights: ['Pedro & Mackwoods Tea Estates', 'Lake Gregory boating & cycling', 'Horton Plains & Worlds End cliff', 'Grand Hotel High Tea ritual', 'Victoria Park floral gardens']
  },
  {
    id: 'galle',
    name: 'Galle & Fort',
    region: 'Southern Coast',
    travelStyle: 'Cultural & Heritage',
    bestFor: 'Culture',
    description: 'A fortified 16th-century coastal city with Portuguese and Dutch colonial architecture.',
    fullDescription: 'Galle Fort is a living UNESCO World Heritage site where cobbled laneways are lined with boutique jewelers, art galleries, gelato cafes, and restored colonial villas. Walk the massive ocean ramparts as the Indian Ocean sun sinks below the horizon.',
    tags: ['Colonial', 'Coast', 'UNESCO'],
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=900&q=80',
    rating: 4.92,
    bestSeason: 'Nov - Apr',
    suggestedDuration: '2-3 Days',
    highlights: ['Galle Fort Ramparts walk', 'Galle Lighthouse & Flag Rock', 'Boutique shopping in Pedlar Street', 'Dutch Reformed Church', 'Maritime Archaeology Museum']
  },
  {
    id: 'yala',
    name: 'Yala National Park',
    region: 'Southern Coast',
    travelStyle: 'Adventure & Nature',
    bestFor: 'Wildlife',
    description: 'Sri Lanka’s premier wildlife park, boasting the highest leopard density on earth.',
    fullDescription: 'Spanning arid scrubland, coastal lagoons, and rocky outcrops, Yala is world-renowned for game viewing. Spot Sri Lankan leopards (*Panthera pardus kotiya*), herds of Asian elephants, sloth bears, mugger crocodiles, and over 200 species of vibrant tropical birds.',
    tags: ['Safari', 'Wildlife', 'Nature'],
    image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=900&q=80',
    rating: 4.94,
    bestSeason: 'Feb - Jul',
    suggestedDuration: '2 Days',
    highlights: ['Private 4x4 Leopard Tracker Safari', 'Elephant herds by freshwater waterholes', 'Sloth bear sightings during palu fruit season', 'Luxury safari bush camping', 'Patanangala beach coastline']
  },
  {
    id: 'mirissa',
    name: 'Mirissa & Weligama',
    region: 'Southern Coast',
    travelStyle: 'Coastal & Beach',
    bestFor: 'Surfing',
    description: 'Golden crescent bays celebrated for blue whale watching and surf breaks.',
    fullDescription: 'Mirissa is the premier destination for ethical blue whale watching in the deep Indian Ocean trench. Neighbouring Weligama offers gentle rolling surf waves for beginners, while Mirissas coconut tree hill is the most iconic sunset vantage point on the southern coast.',
    tags: ['Whales', 'Beaches', 'Surfing'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    rating: 4.87,
    bestSeason: 'Nov - Apr',
    suggestedDuration: '2-4 Days',
    highlights: ['Blue Whale & Dolphin ocean expeditions', 'Coconut Tree Hill panoramic views', 'Secret Beach hideaway', 'Weligama bay surf lessons', 'Fresh seafood barbecue on the sand']
  },
  {
    id: 'anuradhapura',
    name: 'Anuradhapura',
    region: 'Cultural Triangle',
    travelStyle: 'Cultural & Heritage',
    bestFor: 'Historical Ruins',
    description: 'Sacred ancient capital with colossal brick stupas and the sacred Bodhi tree.',
    fullDescription: 'Sri Lankas first ancient capital for over a millennium, Anuradhapura is a sacred wonderland of towering white stupas (Ruwanwelisaya, Jetavanaramaya) that once rivalled the Pyramids of Giza in scale, alongside the Sri Maha Bodhi, the oldest historically recorded tree in the world.',
    tags: ['UNESCO', 'Sacred', 'History'],
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=900&q=80',
    rating: 4.91,
    bestSeason: 'Nov - Apr',
    suggestedDuration: '1-2 Days',
    highlights: ['Jaya Sri Maha Bodhi tree', 'Ruwanwelisaya colossal white stupa', 'Jetavanaramaya ancient brick monolith', 'Twin Ponds (Kuttam Pokuna)', 'Mihintale cradle of Buddhism']
  }
];

export const TOURS: Tour[] = [
  {
    id: 'cultural-triangle-expedition',
    title: 'The Cultural Triangle Expedition',
    category: 'CULTURAL',
    durationDays: 7,
    durationLabel: '7 Days',
    pricePerPerson: 1250,
    rating: 4.9,
    reviewCount: 48,
    isCuratorsPick: false,
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=900&q=80',
    shortDescription: 'Journey through the ancient kingdoms of Anuradhapura, Polonnaruwa, and the iconic Sigiriya Rock fortress.',
    fullDescription: 'Immerse yourself in three millennia of Buddhist civilization, royal dynasties, and engineering wonders across Sri Lankas Cultural Triangle. Explore royal water gardens, cave temple fresco galleries, and colossal monasteries in utmost comfort with our master archaeologist guides.',
    groupSize: 'Private (2-8 persons)',
    bestSeason: 'Nov - Apr',
    activityLevel: 'Moderate',
    included: [
      'Private luxury AC vehicle with dedicated English-speaking chauffeur guide',
      '6 nights in 5-star boutique heritage hotels',
      'Daily curated breakfasts and signature welcome dinner',
      'All entrance admissions: Sigiriya, Dambulla Caves, Polonnaruwa, Anuradhapura',
      'Private jeep safari in Minneriya National Park for the Elephant Gathering'
    ],
    excluded: [
      'International airfares',
      'Travel insurance and entry visas',
      'Personal expenditures & alcoholic beverages'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Colombo & Transfer to Cultural Plains',
        location: 'Colombo to Habarana',
        description: 'Meet your private chauffeur at Bandaranaike International Airport with a warm Sri Lankan welcome. Journey into the lush central plains, checking into your boutique jungle resort.',
        highlights: ['VIP airport greeting', 'Scenic countryside drive', 'Ayurvedic welcome massage'],
        meals: 'Dinner Included',
        stay: 'Cinnamon Lodge or Jetwing Vil Uyana'
      },
      {
        day: 2,
        title: 'The Ancient Citadel of Anuradhapura',
        location: 'Anuradhapura',
        description: 'Discover the ancient capital founded in the 4th century BC. Marvel at the sacred Sri Maha Bodhi tree and the colossal Ruwanwelisaya stupa.',
        highlights: ['Sacred Bo Tree pilgrimage', 'Colossal ancient brick stupas', 'Archaeologist-guided walk'],
        meals: 'Breakfast, Lunch & Dinner',
        stay: 'Cinnamon Lodge Habarana'
      },
      {
        day: 3,
        title: 'Sigiriya Lion Rock & Village Cooking Experience',
        location: 'Sigiriya',
        description: 'Ascend the dramatic 5th-century Sigiriya Rock Fortress at sunrise before heat sets in. In the afternoon, enjoy an authentic traditional bullock cart ride and claypot curry masterclass.',
        highlights: ['Sunrise ascent of Sigiriya Lion Rock', 'Ancient mirror wall & frescoes', 'Village claypot cooking experience'],
        meals: 'Breakfast & Farm Lunch',
        stay: 'Jetwing Vil Uyana'
      },
      {
        day: 4,
        title: 'Polonnaruwa Medieval Capital & Minneriya Safari',
        location: 'Polonnaruwa & Minneriya',
        description: 'Cycle through the preserved stone ruins of King Parakramabahu’s medieval kingdom. Later, embark on an open-top 4x4 safari to witness wild elephant herds gathering at the ancient reservoir.',
        highlights: ['Gal Vihara granite Buddha statues', 'Minneriya wild elephant safari', 'Lake sunset cocktails'],
        meals: 'Breakfast & Dinner',
        stay: 'Jetwing Vil Uyana'
      },
      {
        day: 5,
        title: 'Dambulla Golden Cave Temple & Spice Highlands',
        location: 'Dambulla to Kandy',
        description: 'Visit the UNESCO-listed Dambulla Cave Temple featuring 150+ gilded Buddha statues inside five natural cavern sanctuaries. Continue into the highland spice hills of Matale.',
        highlights: ['Dambulla Cave monastery', 'Organic spice estate discovery', 'Arrival in sacred Kandy'],
        meals: 'Breakfast & Spiced Lunch',
        stay: 'The Golden Crown Hotel / Earls Regency Kandy'
      },
      {
        day: 6,
        title: 'Sacred Tooth Relic & Royal Botanical Gardens',
        location: 'Kandy',
        description: 'Attend the morning puja drumming ceremony at the Temple of the Sacred Tooth Relic. Stroll through the giant Javan fig trees and orchid houses at Peradeniya Royal Botanical Gardens.',
        highlights: ['Temple of the Tooth Relic puja', 'Peradeniya Orchid Gardens', 'Kandyan fire-walking performance'],
        meals: 'Breakfast & Farewell Dinner',
        stay: 'The Golden Crown Hotel Kandy'
      },
      {
        day: 7,
        title: 'Highland Descent & Departure',
        location: 'Kandy to Colombo Airport',
        description: 'Savor a leisurely tropical breakfast overlooking the Mahaweli River before a comfortable private transfer back to Colombo Airport for your homeward journey.',
        highlights: ['Highland scenic drive', 'Colombo boutique souvenir stop', 'Airport drop-off'],
        meals: 'Breakfast',
        stay: 'Departure'
      }
    ],
    accommodations: [
      {
        name: 'Jetwing Vil Uyana',
        type: 'Eco-Luxury Water Chalet',
        location: 'Sigiriya',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
        rating: 5.0
      },
      {
        name: 'Earls Regency Kandy',
        type: '5-Star Hillside Luxury',
        location: 'Kandy',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80',
        rating: 4.9
      }
    ]
  },
  {
    id: 'tea-country-coastal-retreat',
    title: 'Tea Country & Coastal Retreat',
    category: 'LUXURY',
    durationDays: 10,
    durationLabel: '10 Days',
    pricePerPerson: 3400,
    rating: 4.96,
    reviewCount: 52,
    isCuratorsPick: true,
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=900&q=80',
    shortDescription: 'Experience ultimate comfort in boutique heritage properties across the misty hill country and golden beaches.',
    fullDescription: 'Designed for discerning travelers who value slow travel and refined luxury. Reside in restored colonial tea planters’ bungalows with private butler service, ride the scenic first-class hill train through mountain passes, and unwind in private beachfront pool villas on the southern coast.',
    groupSize: 'Private (2-6 persons)',
    bestSeason: 'Oct - May',
    activityLevel: 'Easy',
    included: [
      'Dedicated Mercedes/SUV with VIP Chauffeur & English host',
      '9 nights in Relais & Châteaux and luxury boutique properties',
      'All gourmet meals, Ceylon high teas, and sommelier pairings',
      'Private First Class scenic train observation tickets (Kandy to Ella)',
      'Private tea blending masterclass with resident tea planter',
      'Private sunset catamaran sail in Mirissa with champagne'
    ],
    excluded: [
      'International flights',
      'Spa treatments outside included package',
      'Personal shopping'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Ceylon & Luxury Transfer to Tea Trails',
        location: 'Colombo to Hatton / Ceylon Tea Trails',
        description: 'Chauffeured directly from Colombo into the cool misty mountains of Bogawantalawa Valley. Settle into your restored colonial bungalow with a fireside afternoon high tea.',
        highlights: ['Scenic hill country transition', 'Signature high tea overlooking Castlereagh Lake', 'Private butler service'],
        meals: 'Lunch, Afternoon Tea & 4-Course Dinner',
        stay: 'Ceylon Tea Trails (Relais & Châteaux)'
      },
      {
        day: 2,
        title: 'The Planter’s Day & Single-Origin Tea Tasting',
        location: 'Bogawantalawa Tea Valley',
        description: 'Walk through emerald tea fields alongside our resident tea planter. Learn the art of two leaves and a bud plucking, tour an operating 100-year-old factory, and taste rare pekoe vintages.',
        highlights: ['Private tea masterclass', 'Bespoke tea tasting flight', 'Lake kayaking or mountain biking'],
        meals: 'All Inclusive (Gourmet Dining)',
        stay: 'Ceylon Tea Trails (Relais & Châteaux)'
      },
      {
        day: 3,
        title: 'Scenic Highlands & Nuwara Eliya Heritage',
        location: 'Hatton to Nuwara Eliya',
        description: 'Travel past thundering St. Clair and Devon waterfalls to Little England. Enjoy an afternoon gin tasting and botanical walk around colonial Gregory Lake.',
        highlights: ['Waterfalls photo stops', 'Heritage colonial architecture walk', 'Exclusive Grand Hotel high tea'],
        meals: 'All Inclusive',
        stay: 'Heritance Tea Factory / Grand Hotel'
      },
      {
        day: 4,
        title: 'The Legendary Scenic Train Ride to Ella',
        location: 'Nuwara Eliya to Ella',
        description: 'Board the iconic blue train in reserved luxury carriages. Traverse mist-shrouded cloud forests, ravine bridges, and tea terraces, arriving in Ella.',
        highlights: ['World-famous scenic train journey', 'Nine Arch Bridge private viewpoint', 'Ella Gap sunset cocktails'],
        meals: 'Breakfast & Dinner',
        stay: '98 Acres Resort & Spa'
      },
      {
        day: 5,
        title: 'Ella Rock Sunrise & Descent to the Coast',
        location: 'Ella to Tangalle',
        description: 'Morning guided hike to Little Adams Peak before descending the mountain escarpment to the secluded coconut groves and golden beaches of Tangalle.',
        highlights: ['Highland sunrise vistas', 'Ravana Falls cascade', 'Check-in to ocean pool villa'],
        meals: 'Breakfast & Seafood Dinner',
        stay: 'Anantara Peace Haven Tangalle Resort'
      },
      {
        day: 6,
        title: 'Coastal Serenity & Ayurvedic Wellness',
        location: 'Tangalle',
        description: 'A day dedicated to restorative rejuvenation. Enjoy private sunrise yoga by the ocean and personalized Ayurvedic body massages using indigenous herbal oils.',
        highlights: ['Oceanfront sunrise yoga', '60-min Ayurvedic treatment', 'Private beach cabana relaxation'],
        meals: 'Breakfast & Healthy Gourmet Lunch',
        stay: 'Anantara Peace Haven Tangalle'
      },
      {
        day: 7,
        title: 'Private Champagne Catamaran Sail & Whales',
        location: 'Mirissa & Weligama',
        description: 'Board a luxury private catamaran from Mirissa harbour. Sail offshore to observe blue whales and spinner dolphins, followed by swimming in protected turquoise coves.',
        highlights: ['Private luxury catamaran', 'Ethical whale watching', 'Onboard grilled seafood & champagne'],
        meals: 'Breakfast & Onboard Lunch',
        stay: 'Cape Weligama (Relais & Châteaux)'
      },
      {
        day: 8,
        title: 'Historic Galle Fort by Sunset',
        location: 'Galle Fort',
        description: 'Take a private historical walking tour through the 17th-century ramparts of Galle Fort with a local historian. Browse chic art studios and gemstone boutiques.',
        highlights: ['Expert-led Galle Fort private walk', 'Sunset cocktails on the Dutch ramparts', 'Fine dining at The Fort Printers'],
        meals: 'Breakfast & Gourmet Dinner',
        stay: 'Amangalla or Cape Weligama'
      },
      {
        day: 9,
        title: 'Coastal Relaxation & Cinnamon Island Cruise',
        location: 'Koggala Lake & Weligama',
        description: 'Boat safari along serene Koggala Lake, visiting ancient spice islands where artisan families harvest pure Ceylon cinnamon bark.',
        highlights: ['Private lake boat excursion', 'Artisan cinnamon peeling demonstration', 'Farewell gala dinner'],
        meals: 'Breakfast & Gala Dinner',
        stay: 'Cape Weligama'
      },
      {
        day: 10,
        title: 'Southern Expressway Transfer & Departure',
        location: 'Galle to Colombo Airport',
        description: 'Private chauffeur transfer along the ocean expressway directly to Colombo Bandaranaike International Airport for your return flight.',
        highlights: ['Smooth luxury airport transfer', 'Complimentary Ceylon gift hamper'],
        meals: 'Breakfast',
        stay: 'Departure'
      }
    ],
    accommodations: [
      {
        name: 'Ceylon Tea Trails',
        type: 'Relais & Châteaux Luxury Bungalow',
        location: 'Hatton',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80',
        rating: 5.0
      },
      {
        name: 'Cape Weligama',
        type: 'Cliffside Luxury Villa Resort',
        location: 'Weligama',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80',
        rating: 4.98
      }
    ]
  },
  {
    id: 'leopards-elephants-safari',
    title: 'Leopards & Elephants Safari',
    category: 'WILDLIFE',
    durationDays: 5,
    durationLabel: '5 Days',
    pricePerPerson: 980,
    rating: 4.92,
    reviewCount: 39,
    isCuratorsPick: false,
    image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=900&q=80',
    shortDescription: 'Private jeep safaris through Yala and Udawalawe national parks, searching for Sri Lanka’s magnificent Big Three.',
    fullDescription: 'A thrilling expedition for wildlife photographers and nature lovers. Venture deep into the untamed wilderness of Yala and Udawalawe with certified naturalist trackers. Spot elusive leopards, sloth bears, majestic tuskers, and hundreds of vibrant endemic bird species.',
    groupSize: 'Private (2-6 persons)',
    bestSeason: 'Jan - Aug',
    activityLevel: 'Moderate',
    included: [
      'Customized 4x4 safari jeeps with raised photography seats',
      'Expert English naturalist guide and park tracker',
      '4 nights in luxury safari glamping tents and wilderness eco-lodges',
      'All national park entrance tickets and permit fees',
      'Bush breakfast hampers and fireside barbecue dinners'
    ],
    excluded: [
      'International flights',
      'Professional camera lens hire (available on request)',
      'Gratuities for safari spotters'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Transfer to Udawalawe Elephant Sanctuary',
        location: 'Colombo to Udawalawe',
        description: 'Depart Colombo for the southern plains of Udawalawe. Visit the Elephant Transit Home during feeding time to witness orphaned calves being nurtured before wild release.',
        highlights: ['Elephant Transit Home rehabilitation visit', 'Sunset safari drive in Udawalawe', 'Stargazing bush dinner'],
        meals: 'Lunch & Dinner',
        stay: 'Grand Udawalawe Safari Resort'
      },
      {
        day: 2,
        title: 'Udawalawe Morning Safari & Transfer to Yala',
        location: 'Udawalawe to Yala Border',
        description: 'Morning 4x4 game drive tracking large breeding herds of elephants across the savannah. Afternoon transfer to luxury tented safari camps on the perimeter of Yala National Park.',
        highlights: ['Elephants in golden morning light', 'Birding around Udawalawe reservoir', 'Luxury bush camp check-in'],
        meals: 'Breakfast, Lunch & BBQ Dinner',
        stay: 'Cinnamon Wild Yala / Kulu Safaris'
      },
      {
        day: 3,
        title: 'Full-Day Leopard Expedition in Yala Block 1',
        location: 'Yala National Park',
        description: 'Dawn-to-dusk safari tracking the Sri Lankan leopard across rocky outcrops and freshwater waterholes. Keep an eye out for sloth bears and mugger crocodiles.',
        highlights: ['Exclusive dawn park entry', 'Leopard tracking with naturalist', 'Picnic lunch inside the park by the sea'],
        meals: 'Packed Bush Breakfast, Lunch & Dinner',
        stay: 'Cinnamon Wild Yala'
      },
      {
        day: 4,
        title: 'Bundala Wetland Bird Sanctuary & Coastal Wildlife',
        location: 'Bundala National Park & Yala',
        description: 'Explore Bundala, a UNESCO Biosphere Reserve famous for tens of thousands of migratory flamingos, spoonbills, and sea turtle nesting grounds.',
        highlights: ['Bundala wetland birding', 'Flamingo flocks & sea turtle sightings', 'Sunset sundowners on sand dunes'],
        meals: 'Breakfast, Lunch & Fireside Dinner',
        stay: 'Cinnamon Wild Yala'
      },
      {
        day: 5,
        title: 'Final Morning Game Drive & Southern Coast Transfer',
        location: 'Yala to Colombo / South Coast',
        description: 'Final morning game drive for last-minute leopard photography before transferring to your chosen southern beach resort or Colombo International Airport.',
        highlights: ['Golden hour wildlife photography', 'Smooth transfer to next destination'],
        meals: 'Breakfast',
        stay: 'Departure or Beach Extension'
      }
    ],
    accommodations: [
      {
        name: 'Cinnamon Wild Yala',
        type: 'Luxury Eco Safari Lodge',
        location: 'Yala Boundary',
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80',
        rating: 4.95
      }
    ]
  },
  {
    id: 'island-discovery-signature',
    title: '10 Days — Island Discovery',
    category: 'LUXURY',
    durationDays: 10,
    durationLabel: '10 Days',
    pricePerPerson: 4200,
    rating: 4.98,
    reviewCount: 64,
    isCuratorsPick: true,
    isPremium: true,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=900&q=80',
    shortDescription: 'A curated journey through ancient ruins, lush tea estates, and pristine coastlines. Experience the ultimate expression of Sri Lankan heritage and natural beauty.',
    fullDescription: 'The definitive Sri Lankan expedition. Designed to immerse you in the islands greatest treasures: the monumental UNESCO ruins of Sigiriya and Dambulla, the spiritual sanctity of Kandy, the tranquil tea plantations of the central highlands, the wildlife-rich savannahs of Yala, and the living colonial ramparts of Galle Fort. Handcrafted with luxury boutique accommodations and private insider access throughout.',
    groupSize: 'Private (2-6 persons)',
    bestSeason: 'Year-Round (Best Oct - Apr)',
    activityLevel: 'Moderate',
    included: [
      'Private luxury AC SUV with dedicated English Chauffeur Guide',
      '9 nights in premier boutique & 5-star heritage hotels',
      'Daily curated breakfasts and signature dining experiences',
      'All UNESCO World Heritage site admissions (Sigiriya, Dambulla, Kandy, Galle)',
      'Reserved 1st-Class panoramic scenic train tickets from Kandy to Ella',
      'Private 4x4 Leopard Safari with senior naturalist tracker in Yala',
      '24/7 dedicated concierge service and airport VIP escort'
    ],
    excluded: [
      'International flights',
      'Personal visas & travel insurance',
      'Gratuities and incidental charges'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Colombo & Coastal Transition',
        location: 'Colombo',
        description: 'Arrive at Bandaranaike International Airport where your private host welcomes you. Take a brief orientation tour of Colombo’s historic colonial quarters before checking in to your seaside suite.',
        highlights: ['VIP airport assistance', 'Galle Face Hotel sunset high tea', 'Old Dutch Hospital dining'],
        meals: 'Welcome Dinner Included',
        stay: 'The Galle Face Hotel, Colombo'
      },
      {
        day: 2,
        title: 'Journey to the Cultural Triangle & Dambulla Caves',
        location: 'Colombo to Sigiriya',
        description: 'Drive inland toward the ancient heartland. Stop at Dambulla Cave Temple to marvel at 2,000-year-old rock paintings and gilded statues carved directly into granite caverns.',
        highlights: ['Dambulla Golden Cave sanctuary', 'Panoramic vistas of the central plains', 'Eco-chalet check-in at Sigiriya'],
        meals: 'Breakfast & Traditional Lunch',
        stay: 'Jetwing Vil Uyana, Sigiriya'
      },
      {
        day: 3,
        title: 'Sigiriya Lion Rock Sunrise & Minneriya Gathering',
        location: 'Sigiriya & Minneriya',
        description: 'Ascend Sigiriya Rock Fortress at first light to admire the mirror walls, ancient frescoes, and breathtaking 360-degree views from King Kashyapa’s palace citadel. Later, private safari in Minneriya.',
        highlights: ['Sunrise atop the 5th-century Lion Rock', 'Centuries-old wall frescoes', 'Safari witnessing hundreds of wild elephants'],
        meals: 'Breakfast & Farm-to-Table Dinner',
        stay: 'Jetwing Vil Uyana, Sigiriya'
      },
      {
        day: 4,
        title: 'Highland Sacred Kingdom of Kandy',
        location: 'Sigiriya to Kandy',
        description: 'Travel into the misty hills of Kandy, stopping at an organic spice garden in Matale. In the evening, attend the private evening puja ceremony at the Temple of the Sacred Tooth Relic.',
        highlights: ['Matale artisan spice garden', 'Sacred Tooth Relic temple puja', 'Kandy Lake evening stroll'],
        meals: 'Breakfast & Spiced Dinner',
        stay: 'The Kandy House'
      },
      {
        day: 5,
        title: 'Peradeniya Royal Gardens & Highland Tea Country',
        location: 'Kandy to Nuwara Eliya',
        description: 'Explore the 147-acre Royal Botanical Gardens of Peradeniya before winding upward through verdant tea-blanketed mountains to Nuwara Eliya ("Little England").',
        highlights: ['Giant orchid and palm avenue walk', 'Ramboda waterfalls lookout', 'Private tea estate walk and tasting'],
        meals: 'Breakfast & High Tea',
        stay: 'Heritance Tea Factory'
      },
      {
        day: 6,
        title: 'The Iconic Blue Train Journey to Ella',
        location: 'Nuwara Eliya to Ella',
        description: 'Board the world-famous blue train across the mountain ridge to Ella. Marvel at the engineering marvel of the Nine Arch Bridge and hike to Little Adam’s Peak.',
        highlights: ['1st class panoramic rail journey', 'Nine Arch Bridge train photo op', 'Little Adam’s Peak sunset'],
        meals: 'Breakfast & Mountain View Dinner',
        stay: '98 Acres Resort & Spa'
      },
      {
        day: 7,
        title: 'Descent to the Wilderness of Yala',
        location: 'Ella to Yala National Park',
        description: 'Descend through the southern plains to Yala. Settle into a luxury safari camp bordering the wilderness and enjoy sundowners around a crackling campfire.',
        highlights: ['Ravana Falls waterfall vista', 'Luxury safari glamping experience', 'Fireside barbecue dinner under stars'],
        meals: 'Breakfast, Lunch & BBQ Dinner',
        stay: 'Cinnamon Wild Yala'
      },
      {
        day: 8,
        title: 'Private Game Safari on the Leopard Trail',
        location: 'Yala National Park',
        description: 'An exhilarating dawn game drive tracking leopards, sloth bears, and Asian tuskers with an expert naturalist tracker.',
        highlights: ['Dawn wildlife tracking', 'Leopard and elephant sightings', 'Oceanfront lagoon birdwatching'],
        meals: 'Bush Breakfast, Lunch & Dinner',
        stay: 'Cinnamon Wild Yala'
      },
      {
        day: 9,
        title: 'Galle Dutch Fort & Ocean Sunset',
        location: 'Yala to Galle',
        description: 'Drive along the southern coastline to the UNESCO-listed Galle Fort. Wander atmospheric cobblestone lanes lined with heritage boutiques, Dutch churches, and ocean ramparts.',
        highlights: ['Galle Fort historic ramparts walk', 'Artisan boutiques and gemstone galleries', 'Sunset seafood dinner on the ramparts'],
        meals: 'Breakfast & Seafood Dinner',
        stay: 'Amangalla or The Fort Printers'
      },
      {
        day: 10,
        title: 'Southern Coast to Colombo & Farewell',
        location: 'Galle to Colombo Airport',
        description: 'Relax over a leisurely tropical breakfast before your private express transfer to Bandaranaike International Airport for your flight home.',
        highlights: ['Morning beach walk', 'Expressway transfer to airport', 'VIP departure farewell'],
        meals: 'Breakfast',
        stay: 'Departure'
      }
    ],
    accommodations: [
      {
        name: 'Jetwing Vil Uyana',
        type: 'Private Pool Villa on Water',
        location: 'Sigiriya',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
        rating: 5.0
      },
      {
        name: 'The Kandy House',
        type: '18th-Century Manor House',
        location: 'Kandy',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80',
        rating: 4.95
      },
      {
        name: '98 Acres Resort & Spa',
        type: 'Luxury Eco Resort',
        location: 'Ella',
        image: 'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=600&q=80',
        rating: 4.98
      }
    ]
  },
  {
    id: 'southern-surf-soul',
    title: 'Southern Surf & Coastal Soul',
    category: 'ADVENTURE',
    durationDays: 8,
    durationLabel: '8 Days',
    pricePerPerson: 1650,
    rating: 4.89,
    reviewCount: 31,
    isCuratorsPick: false,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    shortDescription: 'Catch world-class waves, sail with blue whales, and relax in bohemian coastal beach clubs along the southern shore.',
    fullDescription: 'From the mellow beginner point breaks of Weligama to the peeling reefs of Midigama and Hiriketiya horse-shoe bay. Paired with sunrise ocean yoga, fresh seafood BBQs, and private whale excursions.',
    groupSize: 'Small Group (2-8 persons)',
    bestSeason: 'Nov - Apr',
    activityLevel: 'Moderate',
    included: [
      'Private AC van with surf rack & local guide',
      '7 nights in beachfront boutique surf hotels',
      'Daily surf coaching / board rentals',
      'Private whale watching catamaran sail in Mirissa',
      'Daily healthy brunch & sunset cocktails'
    ],
    excluded: [
      'International flights',
      'Wetsuit/rashguards (optional)'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Welcome to Weligama Bay',
        location: 'Weligama',
        description: 'Arrive at the southern coast, check in to your beachfront lodge, and catch your first sunset wave.',
        highlights: ['Beachfront check-in', 'Sunset surf session', 'Seafood welcome dinner'],
        meals: 'Dinner',
        stay: 'Weligama Bay Resort'
      },
      {
        day: 2,
        title: 'Surfing Coaching & Mirissa Coconut Hill',
        location: 'Mirissa & Weligama',
        description: 'Morning video-analyzed surf session followed by a relaxing afternoon hike to Coconut Tree Hill.',
        highlights: ['Personalized surf coaching', 'Iconic Coconut Hill sunset', 'Beach club evening'],
        meals: 'Brunch & Dinner',
        stay: 'Weligama Bay Resort'
      },
      {
        day: 3,
        title: 'Whale Watching & Secret Beach Cove',
        location: 'Mirissa',
        description: 'Early morning catamaran cruise to spot blue whales and pods of spinner dolphins in the deep sea.',
        highlights: ['Blue Whale ocean safari', 'Secret Beach relaxation', 'Fresh coconut refreshments'],
        meals: 'Breakfast & Lunch',
        stay: 'Weligama Bay Resort'
      },
      {
        day: 4,
        title: 'Hiriketiya Horseshoe Bay & Yoga',
        location: 'Hiriketiya',
        description: 'Transfer to trendy Hiriketiya bay, known for its tranquil turquoise swimming waters, left-hand reef break, and treehouse cafes.',
        highlights: ['Hiriketiya surf break', 'Open-air yoga pavilion', 'Artisan pizza & live music'],
        meals: 'Breakfast & Dinner',
        stay: 'Salt House Hiriketiya'
      },
      {
        day: 5,
        title: 'Galle Fort Heritage & Sunset Ramparts',
        location: 'Galle Fort',
        description: 'Afternoon trip to Galle Fort. Explore cobbled alleys and watch cliff divers leap into the roaring Indian Ocean.',
        highlights: ['Galle Fort exploration', 'Lighthouse photo stop', 'Gelato on Pedlar Street'],
        meals: 'Breakfast & Dinner',
        stay: 'Salt House Hiriketiya'
      },
      {
        day: 6,
        title: 'Koggala Lake Catamaran & Stilt Fishermen',
        location: 'Ahangama & Koggala',
        description: 'Observe Sri Lanka’s traditional stilt fishermen in Ahangama and kayak through tranquil mangrove lagoons.',
        highlights: ['Stilt fishing cultural session', 'Mangrove kayak exploration', 'Beachfront bonfire'],
        meals: 'Breakfast & Dinner',
        stay: 'Salt House Hiriketiya'
      },
      {
        day: 7,
        title: 'Free Surfing & Coastal Farewell Party',
        location: 'Southern Coast',
        description: 'Spend the day surfing your favorite southern breaks, followed by a celebratory beach BBQ with fresh lobster and arrack cocktails.',
        highlights: ['Free surf day', 'Farewell beach feast', 'Live acoustic music'],
        meals: 'Brunch & BBQ Feast',
        stay: 'Salt House Hiriketiya'
      },
      {
        day: 8,
        title: 'Departure Transfer',
        location: 'Southern Coast to Airport',
        description: 'Comfortable transfer via the Southern Expressway to Colombo International Airport.',
        highlights: ['Expressway transfer', 'Departure'],
        meals: 'Breakfast',
        stay: 'Departure'
      }
    ],
    accommodations: [
      {
        name: 'Salt House Hiriketiya',
        type: 'Boutique Surf & Yoga Retreat',
        location: 'Hiriketiya',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
        rating: 4.9
      }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'the-wild',
    title: 'Untamed Encounters',
    category: 'WILDLIFE',
    badge: 'THE WILD',
    image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=900&q=80',
    shortDesc: 'Track leopards, gather with elephant herds, and witness blue whales in the deep Indian ocean.',
    fullDesc: 'Sri Lanka has been named the safari capital of Asia. Experience private game safaris in Yala and Wilpattu, witness the annual Minneriya Elephant Gathering, and sail out to deep submarine canyons where majestic Blue Whales breach at sunrise.',
    duration: 'Half-Day / Full-Day Safaris',
    location: 'Yala, Wilpattu, Minneriya & Mirissa',
    bestTime: 'Nov - Aug',
    highlights: ['Private 4x4 Leopard Safaris', 'Elephant Gathering in Minneriya', 'Ethical Blue Whale Catamaran Cruises', 'Birding in Bundala Wetlands'],
    gridSpan: 'col-span-12 lg:col-span-7 row-span-2'
  },
  {
    id: 'tea-mountains',
    title: 'Tea & Mountains',
    category: 'NATURE & HIGHLANDS',
    badge: 'HIGHLANDS',
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=900&q=80',
    shortDesc: 'Immerse in emerald Ceylon tea estates, misty mountain hikes, and the iconic blue train.',
    fullDesc: 'Walk among misty rolling slopes of Bogawantalawa and Nuwara Eliya. Discover the secrets of orthodox tea manufacturing, sleep in heritage colonial planter bungalows, and ride the scenic train across the Nine Arch Bridge.',
    duration: '2 to 4 Days',
    location: 'Hatton, Nuwara Eliya & Ella',
    bestTime: 'Dec - May',
    highlights: ['Planter-guided estate walks', 'Single-origin tea tastings', 'Scenic 1st Class Blue Train ride', 'Sunrise at Little Adams Peak'],
    gridSpan: 'col-span-12 lg:col-span-5 row-span-1'
  },
  {
    id: 'culinary-arts',
    title: 'Culinary Arts',
    category: 'GASTRONOMY',
    badge: 'GASTRONOMY',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80',
    shortDesc: 'Master aromatic claypot curries, fresh seafood feasts, and spicy street food.',
    fullDesc: 'Sri Lankan cuisine is a celebration of vibrant spices, coconut cream, and ocean-fresh catches. Join master home cooks for village claypot lessons, visit bustling Colombo fish markets, and feast on crispy hoppers, kottu roti, and fiery sambols.',
    duration: '3-4 Hours',
    location: 'Colombo, Galle & Sigiriya Villages',
    bestTime: 'Year-Round',
    highlights: ['Village claypot cooking class', 'Pettah street food exploration', 'Fresh crab feast at Ministry of Crab', 'Cinnamon harvesting masterclass'],
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-3'
  },
  {
    id: 'heritage',
    title: 'Sacred Heritage',
    category: 'CULTURE & HISTORY',
    badge: 'HERITAGE',
    image: 'https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=900&q=80',
    shortDesc: 'Discover 2,500 years of royal kingdoms, sacred relics, and rock-carved sanctuaries.',
    fullDesc: 'Explore ancient UNESCO World Heritage ruins from the monumental Sigiriya rock fortress to the spiritual Temple of the Tooth in Kandy. Walk through living colonial fortifications in Galle and meditate in ancient forest monasteries.',
    duration: 'Full Day',
    location: 'Cultural Triangle & Kandy',
    bestTime: 'Nov - Apr',
    highlights: ['Sigiriya Lion Rock ascent', 'Temple of the Tooth drumming puja', 'Dambulla cave frescoes', 'Galle Fort colonial walking tour'],
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-2'
  },
  {
    id: 'coastal-retreats',
    title: 'Coastal Retreats',
    category: 'BEACH & RELAXATION',
    badge: 'COASTAL',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=900&q=80',
    shortDesc: 'Unwind along golden palm-fringed bays, private ocean villas, and warm tropical waters.',
    fullDesc: 'Discover the secluded coves of Tangalle, the tranquil horseshoe bay of Hiriketiya, and the turquoise waters of Nilaveli. Enjoy private catamaran sunsets, beachfront barbecues, and total relaxation.',
    duration: 'Flexible (3-7 Days)',
    location: 'Tangalle, Mirissa, Bentota & Trincomalee',
    bestTime: 'South: Nov-Apr / East: May-Sep',
    highlights: ['Private beachfront pool villas', 'Sunset catamaran cruises', 'Stilt fishing photography', 'Pristine coral snorkeling'],
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-4'
  },
  {
    id: 'adventure',
    title: 'Island Adventure',
    category: 'ADVENTURE & THRILLS',
    badge: 'ADVENTURE',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=80',
    shortDesc: 'World-class surf breaks, white water rapids in Kitulgala, and Adam’s Peak night climbs.',
    fullDesc: 'For active thrill-seekers: surf consistent point breaks, raft through emerald river canyons in Kitulgala (filming site of *Bridge on the River Kwai*), zip-line across tea valleys in Ella, and climb the sacred summit of Adam’s Peak.',
    duration: 'Single / Multi-Day Trips',
    location: 'Arugam Bay, Kitulgala & Ella',
    bestTime: 'Oct - May',
    highlights: ['Kitulgala river rafting & canyoning', 'Arugam Bay world-class point break surfing', 'Adam’s Peak sunrise pilgrimage', 'Ella flying ravine zip-line'],
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-4'
  },
  {
    id: 'wellness',
    title: 'Ayurvedic Wellness',
    category: 'WELLNESS & SPA',
    badge: 'WELLNESS',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
    shortDesc: 'Ancient healing therapies, herbal steam baths, and sunrise yoga in nature.',
    fullDesc: 'Restore harmony to mind and body with authentic 5,000-year-old Ayurvedic treatments. Guided by certified Ayurvedic doctors, indulge in herbal oil Shirodhara, warm herbal pouch massages, detoxification, and peaceful sunrise yoga.',
    duration: '2 to 14 Days',
    location: 'Bentota, Tangalle & Kandy',
    bestTime: 'Year-Round',
    highlights: ['Personalized Ayurvedic doctor consultation', 'Herbal oil Shirodhara & body therapies', 'Daily oceanfront yoga & meditation', 'Nourishing herbal organic cuisine'],
    gridSpan: 'col-span-12 sm:col-span-12 lg:col-span-4'
  }
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'weather-seasons',
    title: 'Best Time to Visit & Monsoon Patterns',
    category: 'Seasons & Weather',
    icon: 'Sun',
    summary: 'Sri Lanka is a year-round destination with two alternating monsoon seasons, ensuring sunshine is always found on one side of the island.',
    content: [
      'Sri Lanka experiences two main monsoons: the Yala monsoon (May to September) affecting the South and West coasts, and the Maha monsoon (October to January) affecting the North and East.',
      'From December to April: The South-West coast (Colombo, Galle, Mirissa, Bentota) and the Central Highlands (Kandy, Nuwara Eliya, Ella) enjoy dry, sunny, and calm weather.',
      'From May to September: The East Coast (Trincomalee, Passikudah, Arugam Bay) boasts crystal-clear waters and ideal surfing conditions with virtually no rain.'
    ],
    tips: [
      'Peak tourist season: December through March',
      'Whale watching season in Mirissa: November to April',
      'Whale watching in Trincomalee: June to September',
      'Elephant Gathering in Minneriya: July to October'
    ]
  },
  {
    id: 'visa-entry',
    title: 'Visa (ETA), Currency & Practicalities',
    category: 'Visa & Entry',
    icon: 'CreditCard',
    summary: 'Everything you need to know about tourist Electronic Travel Authorizations (ETA), currency exchange, and connectivity.',
    content: [
      'All travelers visiting Sri Lanka must obtain an Electronic Travel Authorization (ETA) online prior to arrival via the official government portal.',
      'The standard tourist visa is valid for 30 or 60 days with double entry options.',
      'Currency: The Sri Lankan Rupee (LKR). Credit cards (Visa and Mastercard) are widely accepted in hotels, upscale restaurants, and shops, but carrying cash is essential for rural vendors, tuk-tuks, and village markets.'
    ],
    tips: [
      'Passport must be valid for at least 6 months from entry date',
      'Local SIM cards (Dialog and Mobitel) can be purchased easily at Colombo airport arrivals for high-speed 4G/5G data',
      'Tipping: 10% is customary for restaurant service, and $15-$25/day for private driver guides'
    ]
  },
  {
    id: 'culture-etiquette',
    title: 'Cultural Etiquette & Temple Visits',
    category: 'Culture & Etiquette',
    icon: 'Shield',
    summary: 'Respectful customs for visiting sacred Buddhist and Hindu shrines across the island.',
    content: [
      'When visiting temples (such as the Temple of the Sacred Tooth or Dambulla Caves), dress modestly: shoulders and knees must be covered for both men and women.',
      'You must remove footwear and headwear before entering temple grounds. Bringing a pair of socks is helpful as stone surfaces can heat up under the afternoon sun.',
      'Never pose with your back turned to a Buddha statue for a photograph, as this is considered disrespectful.'
    ],
    tips: [
      'Wear light white or pastel colored clothing when visiting Buddhist temples',
      'Always use your right hand when giving or receiving items or food',
      'A gentle nod and the traditional greeting "Ayubowan" (May you live long) with palms pressed together is warmly appreciated'
    ]
  },
  {
    id: 'food-tea',
    title: 'Culinary Delights & Ceylon Tea',
    category: 'Food & Tea',
    icon: 'Utensils',
    summary: 'A guide to mouthwatering Sri Lankan specialties and orthodox Ceylon tea grades.',
    content: [
      'Sri Lankan cuisine is rich with spices, roasted curry powders, and creamy coconut milk. Don’t miss trying traditional Egg Hoppers (crispy bowl-shaped rice flour pancakes), fiery Kottu Roti, and fresh Jaffna Crab Curry.',
      'Ceylon Tea is world-renowned for its purity and bright flavor. High-grown teas from Nuwara Eliya are delicate and floral, while low-grown Ruhuna teas are robust and malty.'
    ],
    tips: [
      'Try fresh King Coconut (Thambili) water from roadside stalls for instant hydration',
      'Pol Sambol (spicy coconut, chili, lime & onion relish) goes with almost everything',
      'Look for the Lion Logo on tea boxes to verify 100% Pure Ceylon Tea'
    ]
  },
  {
    id: 'packing-essentials',
    title: 'What to Pack for Sri Lanka',
    category: 'Packing & Essentials',
    icon: 'CheckSquare',
    summary: 'Be prepared for tropical beaches, cool highland climates, and adventurous safari trails.',
    content: [
      'Because Sri Lanka features microclimates ranging from tropical humid beaches (30°C / 86°F) to crisp mountain peaks (12°C / 54°F in Nuwara Eliya), versatile layered clothing is essential.',
      'Lightweight breathable linen and cotton shirts are ideal for coastal and lowland exploration, while a light fleece or warm jacket is needed for highland evenings.'
    ],
    tips: [
      'Eco-friendly reef-safe sunscreen and natural mosquito repellent',
      'Comfortable walking/hiking shoes with good grip for Sigiriya and Ella Rock',
      'Universal power adapter (Sri Lanka commonly uses UK 3-pin Type G plugs and European Type D/M plugs)',
      'Light shawl or sarong for instant temple coverage'
    ]
  }
];
