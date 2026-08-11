/**
 * Destify AI - Firestore & Database Simulator
 * Implements Firestore storage model, Google OAuth auth simulation,
 * Travel Documents Repository, Real-Time Alerts, and Empirical Accuracy Testing Data (Table I).
 */

class DatabaseSimulator {
  constructor() {
    this.storageKey = 'destify_ai_travel_db_v2';
    this.currentUser = {
      name: 'Demonstration Traveler',
      email: 'traveler@destify.ai',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      authenticated: true,
      authMethod: 'Google OAuth 2.0'
    };
    this.initDatabase();
  }

  initDatabase() {
    const existing = localStorage.getItem(this.storageKey);
    if (existing) {
      this.db = JSON.parse(existing);
    } else {
      this.db = {
        users: this.generateSimulatedUserProfiles(50),
        destinations: this.getSeedDestinations(),
        hotels: this.getSeedHotels(),
        places: this.getSeedPlaces(),
        trips: this.getSeedTrips(),
        documents: this.getSeedDocuments(),
        alerts: this.getSeedAlerts(),
        accuracyResults: this.getSeedAccuracyResults()
      };
      this.save();
    }
  }

  save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.db));
  }

  getSeedDestinations() {
    return [
      { id: 'oslo', name: 'Oslo', country: 'Norway', code: 'OSL', hero: '🇳🇴', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80', desc: 'Modern Scandinavian design, fjords, and rich maritime Viking history.' },
      { id: 'tokyo', name: 'Tokyo', country: 'Japan', code: 'TYO', hero: '🇯🇵', image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&auto=format&fit=crop&q=80', desc: 'Futuristic skyscrapers, historic temples, and world-class culinary experiences.' },
      { id: 'paris', name: 'Paris', country: 'France', code: 'PAR', hero: '🇫🇷', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=80', desc: 'Iconic architecture, romantic boulevards, art museums, and fine dining.' },
      { id: 'bali', name: 'Bali', country: 'Indonesia', code: 'DPS', hero: '🇮🇩', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=80', desc: 'Tropical beaches, serene volcanic temples, lush rice terraces, and wellness retreats.' },
      { id: 'swiss', name: 'Swiss Alps', country: 'Switzerland', code: 'ZRH', hero: '🇨🇭', image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=600&auto=format&fit=crop&q=80', desc: 'Breathtaking mountain peaks, scenic alpine railways, and luxury ski resorts.' },
      { id: 'nyc', name: 'New York City', country: 'USA', code: 'NYC', hero: '🇺🇸', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&auto=format&fit=crop&q=80', desc: 'Vibrant metropolis with Broadway theater, Central Park, and iconic landmarks.' }
    ];
  }

  getSeedHotels() {
    return [
      {
        id: 'h1',
        destId: 'oslo',
        name: 'Scandic Oslo City',
        rating: 4.2,
        stars: 4,
        pricePerNight: 140,
        currency: 'USD',
        address: 'Maridalsveien 2, 0170 Oslo, Norway',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&auto=format&fit=crop&q=80',
        amenities: ['Free breakfast', 'Free Wi-Fi', 'Air-conditioned', 'Fitness center'],
        mapQuery: 'Scandic+Oslo+City+Maridalsveien+2+Oslo'
      },
      {
        id: 'h2',
        destId: 'oslo',
        name: 'The Thief',
        rating: 4.8,
        stars: 5,
        pricePerNight: 350,
        currency: 'USD',
        address: 'Landgangen 1, 0251 Oslo, Norway',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&auto=format&fit=crop&q=80',
        amenities: ['Spa & Wellness', 'Waterfront view', 'Fine dining restaurant', 'Cocktail bar'],
        mapQuery: 'The+Thief+Oslo'
      },
      {
        id: 'h3',
        destId: 'oslo',
        name: 'Hotel Continental',
        rating: 4.5,
        stars: 5,
        pricePerNight: 280,
        currency: 'USD',
        address: 'Stortingsgaten 24-26, 0161 Oslo, Norway',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&auto=format&fit=crop&q=80',
        amenities: ['Central location', 'Concierge service', 'Luxury bedding', 'Valet parking'],
        mapQuery: 'Hotel+Continental+Oslo'
      },
      {
        id: 'h4',
        destId: 'oslo',
        name: 'Thon Hotel Vika Atrium',
        rating: 4.3,
        stars: 4,
        pricePerNight: 165,
        currency: 'USD',
        address: 'Munkedamsveien 45, 0250 Oslo, Norway',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&auto=format&fit=crop&q=80',
        amenities: ['Modern business hotel', 'Organic breakfast', 'Near Aker Brygge', 'Free Wi-Fi'],
        mapQuery: 'Thon+Hotel+Vika+Atrium+Oslo'
      }
    ];
  }

  getSeedPlaces() {
    return [
      {
        id: 'p1',
        destId: 'oslo',
        name: 'Oslofjord Cruise & Sightseeing',
        rating: 4.5,
        ticketPrice: 'Around 300-500 NOK ($30-$50)',
        travelTime: '3-4 hours',
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&auto=format&fit=crop&q=80',
        desc: 'Take a scenic fjord boat tour and enjoy breathtaking coastal landscapes, historic lighthouses, and island villages.',
        day: 1,
        mapQuery: 'Oslofjord+Norway'
      },
      {
        id: 'p2',
        destId: 'oslo',
        name: 'Viking Ship Museum & Bygdøy',
        rating: 4.7,
        ticketPrice: 'Around 180 NOK ($18)',
        travelTime: '2-3 hours',
        image: 'https://images.unsplash.com/photo-1508672019048-805479767794?w=400&auto=format&fit=crop&q=80',
        desc: 'Discover remarkably preserved 9th-century Viking ships, ancient burial artifacts, and Norse maritime history.',
        day: 2,
        mapQuery: 'Viking+Ship+Museum+Oslo'
      },
      {
        id: 'p3',
        destId: 'oslo',
        name: 'Akershus Fortress',
        rating: 4.6,
        ticketPrice: 'Around 100 NOK ($10) / Free grounds',
        travelTime: '2-3 hours',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&auto=format&fit=crop&q=80',
        desc: 'Explore the medieval castle built in the 1290s protecting Oslo harbor with panoramic fjord views.',
        day: 1,
        mapQuery: 'Akershus+Fortress+Oslo'
      },
      {
        id: 'p4',
        destId: 'oslo',
        name: 'Vigeland Sculpture Park',
        rating: 4.8,
        ticketPrice: 'Free Admission',
        travelTime: '1-2 hours',
        image: 'https://images.unsplash.com/photo-1578637387939-43c525550085?w=400&auto=format&fit=crop&q=80',
        desc: 'Walk through the world’s largest sculpture park made by a single artist, featuring over 200 granite and bronze human figures.',
        day: 2,
        mapQuery: 'Vigeland+Park+Oslo'
      }
    ];
  }

  getSeedTrips() {
    return [
      {
        id: 'trip_norway_01',
        destination: 'Norway (Oslo)',
        durationDays: 2,
        budgetTier: 'Moderate',
        companionType: 'Solo Adventure',
        createdAt: '2026-08-01',
        status: 'Active',
        totalCostEst: 420,
        hotels: this.getSeedHotels(),
        places: this.getSeedPlaces()
      }
    ];
  }

  getSeedDocuments() {
    return [
      {
        id: 'doc_flt_101',
        title: 'Flight Ticket - SAS Airlines SK804',
        type: 'Flight Ticket',
        destination: 'Oslo (OSL)',
        date: '2026-08-15',
        fileFormat: 'PDF',
        status: 'Verified & Synced',
        icon: '✈️'
      },
      {
        id: 'doc_htl_202',
        title: 'Hotel Voucher - Scandic Oslo City',
        type: 'Accommodation Voucher',
        destination: 'Oslo, Norway',
        date: '2026-08-15 to 2026-08-17',
        fileFormat: 'PDF',
        status: 'Confirmed',
        icon: '🏨'
      },
      {
        id: 'doc_ins_303',
        title: 'Global Travel Health Insurance Policy',
        type: 'Insurance Policy',
        destination: 'Worldwide / Schengen',
        date: 'Valid through 2026-09-01',
        fileFormat: 'PDF',
        status: 'Active Coverage',
        icon: '🛡️'
      }
    ];
  }

  getSeedAlerts() {
    return [
      {
        id: 'alt_01',
        type: 'Weather Warning',
        severity: 'Moderate',
        time: '10 mins ago',
        title: '🌧️ Fjord Rain Advisory - Afternoon Day 1',
        message: 'Light coastal rainfall projected between 02:00 PM - 04:00 PM. AI recommendation updated: Visit Akershus Fortress Castle Interior first, then take covered harbor transport.',
        actionRequired: false
      },
      {
        id: 'alt_02',
        type: 'Flight Monitor',
        severity: 'Normal',
        time: '1 hour ago',
        title: '✈️ Flight SAS SK804 Status Normal',
        message: 'On-time departure confirmed from terminal. Calendar automatically synced.',
        actionRequired: false
      }
    ];
  }

  getSeedAccuracyResults() {
    return [
      { id: 1, item: 'Visitor Place Recommendation', correct: 49, falseCount: 1, accuracy: 98 },
      { id: 2, item: 'Hotel Recommendation', correct: 50, falseCount: 0, accuracy: 100 },
      { id: 3, item: 'Navigation for Accommodation', correct: 49, falseCount: 1, accuracy: 98 },
      { id: 4, item: 'Alternate Transportation', correct: 50, falseCount: 0, accuracy: 100 },
      { id: 5, item: 'Nearby Places and Day Plan', correct: 50, falseCount: 0, accuracy: 100 }
    ];
  }

  generateSimulatedUserProfiles(count) {
    const names = ['Akshata C P', 'Jyotsna A J', 'Rakshitha V', 'Vaishnavi D', 'Shwetha L', 'Sanjeevakumar M. Hatture'];
    const profiles = [];
    for (let i = 1; i <= count; i++) {
      const baseName = names[(i - 1) % names.length];
      profiles.push({
        id: i,
        name: i <= 6 ? baseName : `${baseName} (User ${i})`,
        email: `user_${i}@ncet.edu.in`,
        age: 18 + (i % 38),
        status: 'AUTHENTICATED_GOOGLE_OAUTH',
        tripsCreated: Math.floor(Math.random() * 5) + 1
      });
    }
    return profiles;
  }
}

window.dbSim = new DatabaseSimulator();
