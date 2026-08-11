/**
 * Destify AI - Generative AI & Strength-Based Scoring Engine
 */

import { seedHotels, seedPlaces, seedDestinations } from './dbSimulator';

export function generateItinerary(params) {
  const startTime = performance.now();
  
  // Format destination string to query
  let destInput = params.destination || 'Oslo';
  const cleanDest = destInput.toLowerCase();
  
  // Find matched pre-seeded destination ID
  let matchedDest = seedDestinations.find(d => 
    cleanDest.includes(d.id) || d.id.includes(cleanDest) || cleanDest.includes(d.name.toLowerCase())
  ) || seedDestinations[0]; // Fallback to Oslo

  const destId = matchedDest.id;
  const destName = matchedDest.name;

  const days = parseInt(params.days) || 2;
  const budgetTier = params.budgetTier || 'Moderate';
  const companionType = params.companionType || 'Solo Adventure';
  const foodPref = params.food || 'No Preference';
  const transportPref = params.transport || 'Public Transit';
  const activeTags = params.activities || ['Nature', 'Culture'];

  // Filter hotels and places
  let availableHotels = seedHotels.filter(h => h.destId === destId);
  if (availableHotels.length === 0) {
    availableHotels = seedHotels.filter(h => h.destId === 'oslo');
  }

  // Filter hotels by luxury preference if possible
  let selectedHotel = availableHotels[0];
  if (budgetTier === 'Luxury' && availableHotels.find(h => h.type === 'Luxury Resort')) {
    selectedHotel = availableHotels.find(h => h.type === 'Luxury Resort');
  } else if (budgetTier === 'Budget-Friendly' && availableHotels.find(h => h.type === 'Hostel')) {
    selectedHotel = availableHotels.find(h => h.type === 'Hostel');
  }

  let availablePlaces = seedPlaces.filter(p => p.destId === destId);
  if (availablePlaces.length === 0) {
    availablePlaces = seedPlaces.filter(p => p.destId === 'oslo');
  }

  const budgetMult = budgetTier === 'Budget-Friendly' ? 0.6 : (budgetTier === 'Luxury' ? 1.8 : 1.0);

  // Generate Day-by-Day Timeline
  const itineraryDays = [];
  let totalEstCost = 0;

  const foodRecommendations = {
    'Vegetarian': ['Veggies & Co', 'Green Garden Bistro', 'The Sprout House'],
    'Vegan': ['Purely Plants', 'The Cruelty-Free Spoon', 'Vegan Oasis Cafe'],
    'Halal': ['Al-Mina Fine Dining', 'Sahara Bites', 'Royal Kebab Craft'],
    'Gluten-Free': ['Wheat-Free Bakery & Kitchen', 'Coeliac Cafe', 'Gluten Free Grill'],
    'No Preference': ['Chef’s Table Bistro', 'Golden Plate Brasserie', 'The Local Fork Room']
  };

  const selectedFoods = foodRecommendations[foodPref] || foodRecommendations['No Preference'];

  for (let d = 1; d <= days; d++) {
    // Distribute places across days. Cycle back if places are fewer than days.
    const dayPlaces = availablePlaces.filter(p => p.day === d) || [];
    const place1 = dayPlaces[0] || availablePlaces[d % availablePlaces.length] || availablePlaces[0];
    const place2 = dayPlaces[1] || availablePlaces[(d + 1) % availablePlaces.length] || availablePlaces[1];

    const restaurantLunch = selectedFoods[d % selectedFoods.length];
    const restaurantDinner = selectedFoods[(d + 1) % selectedFoods.length];

    const dayActivities = [
      {
        time: '09:00 AM',
        name: `Arrival & Hotel Check-in / Morning Lounge`,
        duration: '1.5 hrs',
        cost: 0,
        category: 'Leisure',
        desc: `Arrive in ${destName}, check in at ${selectedHotel.name}, and refresh for the trip.`,
        insiderTip: 'Drop your bags off early to begin exploring hands-free.',
        travelTime: '15 mins',
        distance: '1.5 km',
        mapQuery: selectedHotel.mapQuery
      },
      {
        time: '11:00 AM',
        name: place1.name,
        duration: '2 hours',
        cost: Math.round((place1.ticketPrice === 'Free' ? 0 : 25) * budgetMult),
        category: place1.category || 'Sightseeing',
        desc: place1.desc,
        insiderTip: 'Prepare cameras. Optimal photography hours.',
        travelTime: '10 mins',
        distance: place1.distance || '2.0 km',
        mapQuery: place1.mapQuery
      },
      {
        time: '01:00 PM',
        name: `Lunch at ${restaurantLunch}`,
        duration: '1.5 hrs',
        cost: Math.round(25 * budgetMult),
        category: 'Food',
        desc: `Savor curated regional specialties catering to your ${foodPref} preferences.`,
        insiderTip: 'Ask the waiter for the seasonal catch or local beverage pairing.',
        travelTime: '5 mins',
        distance: '0.4 km',
        mapQuery: `${restaurantLunch}+${destName}`
      },
      {
        time: '03:00 PM',
        name: place2.name,
        duration: '2.5 hrs',
        cost: Math.round((place2.ticketPrice === 'Free' ? 0 : 20) * budgetMult),
        category: place2.category || 'Sightseeing',
        desc: place2.desc,
        insiderTip: 'Wear comfortable walking shoes. Audio guides are available online.',
        travelTime: '20 mins',
        distance: place2.distance || '3.5 km',
        mapQuery: place2.mapQuery
      },
      {
        time: '07:00 PM',
        name: `Dinner at ${restaurantDinner}`,
        duration: '2 hrs',
        cost: Math.round(45 * budgetMult),
        category: 'Food',
        desc: `Wind down with high-quality dining, local hospitality, and fresh custom courses.`,
        insiderTip: 'Rooftop seating provides the best city line views. Reservations recommended.',
        travelTime: '12 mins',
        distance: '1.8 km',
        mapQuery: `${restaurantDinner}+${destName}`
      }
    ];

    // Calculate cost for activities
    const dayCost = dayActivities.reduce((acc, a) => acc + a.cost, 0) + selectedHotel.pricePerNight;
    totalEstCost += dayCost;

    itineraryDays.push({
      dayNumber: d,
      title: `Day ${d}: ${d === 1 ? 'Historic Center & Architecture' : 'Scenic Parks & Dining Heritage'}`,
      estimatedDayCost: dayCost,
      activities: dayActivities
    });
  }

  const endTime = performance.now();
  const algorithmExecutionMs = (endTime - startTime).toFixed(2);

  // Return formatted full AI itinerary payload
  return {
    id: `trip_${Date.now()}`,
    metadata: {
      destination: destName,
      days,
      budgetTier,
      companionType,
      algorithmExecutionMs,
      manualPlanningMins: Math.round(days * 135),
      aiPlanningMins: 1.8,
      timeSavedPercent: 96,
      image: matchedDest.image,
      dates: params.dates || '2026-08-15 to 2026-08-17'
    },
    preferences: {
      food: foodPref,
      transport: transportPref,
      accommodation: selectedHotel.type,
      activities: activeTags
    },
    summary: {
      totalCost: totalEstCost,
      avgDailyCost: Math.round(totalEstCost / days)
    },
    hotels: availableHotels,
    selectedHotel,
    places: availablePlaces,
    days: itineraryDays
  };
}

export function generateContingencyPlan(originalItinerary, alertReason) {
  const updated = JSON.parse(JSON.stringify(originalItinerary));
  
  updated.days.forEach(day => {
    day.activities.forEach(act => {
      // Replace outdoor sightseeing with covered alternatives
      if (act.category === 'Nature' || act.category === 'Sightseeing') {
        act.name = `[AI Alternative] Covered Museum / Art Gallery Exploration`;
        act.desc = `Replaced outdoor activity due to unexpected contingency: ${alertReason}. Stay dry and comfortable.`;
        act.insiderTip = 'Use self-guided interactive audio modules.';
        act.cost = Math.round(act.cost * 0.9);
        act.isContingency = true;
      }
      
      // Update transportation warning
      if (act.name.includes('Arrival')) {
        act.name = `[AI Route Re-route] Arrival via Express Metro (Alternative)`;
        act.desc = `Airport cabs experiencing delays due to ${alertReason}. Metro is running normally.`;
        act.insiderTip = 'Buy tickets at the kiosk or tap using touchless cards.';
        act.isContingency = true;
      }
    });
  });

  return updated;
}
