/**
 * Destify AI - Rich Database and Travel Simulator
 */

export const seedDestinations = [
  {
    id: 'oslo',
    name: 'Oslo',
    country: 'Norway',
    code: 'OSL',
    hero: '🇳🇴',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80',
    desc: 'Modern Scandinavian design, majestic fjords, and a rich Viking history.',
    bestTime: 'May to August',
    estBudget: '$150 - $350 / day',
    recommendationReason: 'Recommended for you because you prefer nature walks, clean design, and scenic water views.'
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    code: 'TYO',
    hero: '🇯🇵',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=80',
    desc: 'Neon-lit skyscrapers, ancient temples, and unparalleled culinary excellence.',
    bestTime: 'March to May & September to November',
    estBudget: '$120 - $300 / day',
    recommendationReason: 'Recommended for you because you enjoy vibrant nightlife, shopping, and unique cultural histories.'
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    code: 'PAR',
    hero: '🇫🇷',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop&q=80',
    desc: 'A global center for art, fashion, gastronomy, and iconic architecture.',
    bestTime: 'April to June & October to November',
    estBudget: '$130 - $320 / day',
    recommendationReason: 'Recommended for you because you selected luxury accommodations, fine culinary tags, and historical art museums.'
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    code: 'DPS',
    hero: '🇮🇩',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop&q=80',
    desc: 'Famed forested volcanic mountains, iconic rice paddies, beaches, and coral reefs.',
    bestTime: 'April to October',
    estBudget: '$60 - $150 / day',
    recommendationReason: 'Recommended for you because you love low-cost/budget travel, relaxing beach retreats, and nature experiences.'
  }
];

export const seedHotels = [
  // Oslo Hotels
  {
    id: 'h_oslo_1',
    destId: 'oslo',
    name: 'Scandic Oslo City',
    rating: 4.2,
    stars: 4,
    pricePerNight: 140,
    address: 'Maridalsveien 2, 0170 Oslo, Norway',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80',
    amenities: ['Free breakfast', 'Free Wi-Fi', 'Gym Access', 'Near Transit'],
    mapQuery: 'Scandic+Oslo+City+Oslo',
    type: 'Hotel'
  },
  {
    id: 'h_oslo_2',
    destId: 'oslo',
    name: 'The Thief Luxury Hotel',
    rating: 4.8,
    stars: 5,
    pricePerNight: 350,
    address: 'Landgangen 1, 0251 Oslo, Norway',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=80',
    amenities: ['Spa & Wellness', 'Fjord Balcony', 'Cocktail Lounge', 'Art Gallery'],
    mapQuery: 'The+Thief+Oslo',
    type: 'Luxury Resort'
  },
  {
    id: 'h_oslo_3',
    destId: 'oslo',
    name: 'Anker Hostel Oslo',
    rating: 3.8,
    stars: 2,
    pricePerNight: 45,
    address: 'Storgata 55, 0182 Oslo, Norway',
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&auto=format&fit=crop&q=80',
    amenities: ['Budget Dorms', 'Bicycle Rental', 'Shared Kitchen', 'Laundromat'],
    mapQuery: 'Anker+Hostel+Oslo',
    type: 'Hostel'
  },

  // Tokyo Hotels
  {
    id: 'h_tokyo_1',
    destId: 'tokyo',
    name: 'Shinjuku Granbell Hotel',
    rating: 4.3,
    stars: 4,
    pricePerNight: 175,
    address: '2-14-5 Kabukicho, Shinjuku, Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&auto=format&fit=crop&q=80',
    amenities: ['Rooftop Bar', 'Modern Art Decor', 'Close to Metro', 'Free Wi-Fi'],
    mapQuery: 'Shinjuku+Granbell+Hotel+Tokyo',
    type: 'Hotel'
  },
  {
    id: 'h_tokyo_2',
    destId: 'tokyo',
    name: 'Aman Tokyo Resort',
    rating: 4.9,
    stars: 5,
    pricePerNight: 850,
    address: '1-5-6 Otemachi, Chiyoda-ku, Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&auto=format&fit=crop&q=80',
    amenities: ['Infinite Pool', 'Full-service Spa', 'Skyline View Dining', 'Personal Butler'],
    mapQuery: 'Aman+Tokyo+Hotel',
    type: 'Luxury Resort'
  },

  // Paris Hotels
  {
    id: 'h_paris_1',
    destId: 'paris',
    name: 'Hotel Regina Louvre',
    rating: 4.6,
    stars: 5,
    pricePerNight: 310,
    address: '2 Place des Pyramides, 75001 Paris, France',
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&auto=format&fit=crop&q=80',
    amenities: ['Eiffel Tower view', 'Classic French Decor', 'Bar & Terrace', 'Pets Allowed'],
    mapQuery: 'Hotel+Regina+Louvre+Paris',
    type: 'Hotel'
  },
  {
    id: 'h_paris_2',
    destId: 'paris',
    name: 'Les Piaules Nation Hostel',
    rating: 4.0,
    stars: 2,
    pricePerNight: 55,
    address: '28 Boulevard de Charonne, 75020 Paris, France',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&auto=format&fit=crop&q=80',
    amenities: ['Rooftop Terrace', 'Specialty Cafe', 'Dorm & Private Rooms', 'Bar'],
    mapQuery: 'Les+Piaules+Nation+Paris',
    type: 'Hostel'
  },

  // Bali Hotels
  {
    id: 'h_bali_1',
    destId: 'bali',
    name: 'Ubud Hanging Gardens',
    rating: 4.8,
    stars: 5,
    pricePerNight: 290,
    address: 'Banjar Susut, Desa Buahan, Payangan, Gianyar, Bali',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&auto=format&fit=crop&q=80',
    amenities: ['Split-level Infinity Pool', 'Jungle View Villas', 'Spa Treatments', 'Yoga Shala'],
    mapQuery: 'Hanging+Gardens+Ubud+Bali',
    type: 'Luxury Resort'
  },
  {
    id: 'h_bali_2',
    destId: 'bali',
    name: 'Seminyak Beach Hostel & Surf',
    rating: 4.1,
    stars: 2,
    pricePerNight: 30,
    address: 'Jalan Double Six, Seminyak, Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&auto=format&fit=crop&q=80',
    amenities: ['Walk to Beach', 'Surfboard rental', 'Pool Table', 'Social Bar'],
    mapQuery: 'Double+Six+Beach+Seminyak',
    type: 'Hostel'
  }
];

export const seedPlaces = [
  // Oslo Places
  {
    id: 'p_oslo_1',
    destId: 'oslo',
    name: 'Oslofjord Fjord Cruise',
    rating: 4.5,
    ticketPrice: '$35',
    travelTime: '2 hours',
    distance: '3.2 km',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80',
    desc: 'Explore the narrow channels, cozy summer houses, and small islands dotting the beautiful Oslofjord.',
    day: 1,
    mapQuery: 'Oslofjord+Oslo',
    category: 'Nature'
  },
  {
    id: 'p_oslo_2',
    destId: 'oslo',
    name: 'Vigeland Sculpture Park',
    rating: 4.8,
    ticketPrice: 'Free',
    travelTime: '1.5 hours',
    distance: '4.1 km',
    image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?w=600&auto=format&fit=crop&q=80',
    desc: 'The unique sculpture park features over 200 granite, bronze, and iron works by Gustav Vigeland.',
    day: 1,
    mapQuery: 'Vigeland+Park+Oslo',
    category: 'Culture'
  },
  {
    id: 'p_oslo_3',
    destId: 'oslo',
    name: 'Akershus Fortress',
    rating: 4.6,
    ticketPrice: 'Free (Grounds)',
    travelTime: '2 hours',
    distance: '1.2 km',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80',
    desc: 'Discover Oslo’s military history in this medieval castle constructed in the 1290s to protect the harbor.',
    day: 2,
    mapQuery: 'Akershus+Fortress+Oslo',
    category: 'Culture'
  },

  // Tokyo Places
  {
    id: 'p_tokyo_1',
    destId: 'tokyo',
    name: 'Senso-ji Temple Asakusa',
    rating: 4.7,
    ticketPrice: 'Free',
    travelTime: '2 hours',
    distance: '8.4 km',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&auto=format&fit=crop&q=80',
    desc: 'Tokyos oldest and most iconic Buddhist temple, complete with the vibrant Nakamise shopping street.',
    day: 1,
    mapQuery: 'Sensoji+Temple+Tokyo',
    category: 'Culture'
  },
  {
    id: 'p_tokyo_2',
    destId: 'tokyo',
    name: 'Shibuya Crossing & Hachiko',
    rating: 4.6,
    ticketPrice: 'Free',
    travelTime: '1 hour',
    distance: '0.1 km',
    image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=600&auto=format&fit=crop&q=80',
    desc: 'Navigate the busiest pedestrian intersection in the world and view the famous faithful dog statue.',
    day: 1,
    mapQuery: 'Shibuya+Crossing+Tokyo',
    category: 'Shopping'
  },
  {
    id: 'p_tokyo_3',
    destId: 'tokyo',
    name: 'Shinjuku Gyoen National Garden',
    rating: 4.8,
    ticketPrice: '$4',
    travelTime: '2 hours',
    distance: '3.5 km',
    image: 'https://images.unsplash.com/photo-1504618223053-559bdef9dd5a?w=600&auto=format&fit=crop&q=80',
    desc: 'A gorgeous sprawling botanical garden showcasing traditional Japanese, English, and French landscaped gardens.',
    day: 2,
    mapQuery: 'Shinjuku+Gyoen+National+Garden',
    category: 'Nature'
  },

  // Paris Places
  {
    id: 'p_paris_1',
    destId: 'paris',
    name: 'Eiffel Tower',
    rating: 4.8,
    ticketPrice: '$18 - $28',
    travelTime: '3 hours',
    distance: '2.5 km',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=80',
    desc: 'The iconic wrought-iron lattice monument offering panoramic vistas over the Parisian rooftops.',
    day: 1,
    mapQuery: 'Eiffel+Tower+Paris',
    category: 'Culture'
  },
  {
    id: 'p_paris_2',
    destId: 'paris',
    name: 'Louvre Art Museum',
    rating: 4.7,
    ticketPrice: '$20',
    travelTime: '4 hours',
    distance: '1.0 km',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
    desc: 'The worlds largest art museum containing precious masterpieces like the Mona Lisa and Venus de Milo.',
    day: 2,
    mapQuery: 'Louvre+Museum+Paris',
    category: 'Culture'
  },

  // Bali Places
  {
    id: 'p_bali_1',
    destId: 'bali',
    name: 'Tegallalang Rice Terraces',
    rating: 4.6,
    ticketPrice: '$2',
    travelTime: '2.5 hours',
    distance: '12 km',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=80',
    desc: 'Stunning terraced hillsides using subak, the traditional cooperative Balinese irrigation system.',
    day: 1,
    mapQuery: 'Tegallalang+Rice+Terraces+Bali',
    category: 'Nature'
  },
  {
    id: 'p_bali_2',
    destId: 'bali',
    name: 'Uluwatu Sunset Temple',
    rating: 4.8,
    ticketPrice: '$3',
    travelTime: '3 hours',
    distance: '25 km',
    image: 'https://images.unsplash.com/photo-1537953773315-2213cdc276c8?w=600&auto=format&fit=crop&q=80',
    desc: 'Perched dramatically on a steep sea cliff, this temple offers traditional Kecak fire dance shows at sunset.',
    day: 2,
    mapQuery: 'Uluwatu+Temple+Bali',
    category: 'Culture'
  }
];

export const seedAccuracyResults = [
  { id: 1, item: 'Visitor Place Recommendation', correct: 49, falseCount: 1, accuracy: 98 },
  { id: 2, item: 'Hotel Recommendation', correct: 50, falseCount: 0, accuracy: 100 },
  { id: 3, item: 'Navigation for Accommodation', correct: 49, falseCount: 1, accuracy: 98 },
  { id: 4, item: 'Alternate Transportation', correct: 50, falseCount: 0, accuracy: 100 },
  { id: 5, item: 'Nearby Places and Day Plan', correct: 50, falseCount: 0, accuracy: 100 }
];
