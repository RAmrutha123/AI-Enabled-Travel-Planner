import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import TripCard from '../components/TripCard';
import { Briefcase, Compass, Search, Filter } from 'lucide-react';
import { generateItinerary } from '../services/aiEngine';

export default function MyTrips() {
  const { trips, deleteTrip, duplicateTrip, setActiveItinerary } = useAuth();
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = ['All', 'Upcoming', 'Completed', 'Saved'];

  // Handle viewing trip details
  const handleView = (trip) => {
    // If the trip already has activeItineraryData preloaded, set it. Otherwise rebuild mock
    if (trip.itineraryData) {
      setActiveItinerary(trip.itineraryData);
    } else {
      // Re-trigger simulator fallback to set matching active trip
      const mockResult = generateItinerary({
        destination: trip.destination,
        days: trip.days,
        budgetTier: trip.budgetTier,
        companionType: trip.companionType
      });
      setActiveItinerary(mockResult);
    }
    navigate(`/trip/${trip.id}`);
  };

  const handleEdit = (trip) => {
    navigate('/plan-trip', { state: { prefilledDestination: trip.destination } });
  };

  const handleDownload = (trip) => {
    alert(`Downloading itinerary for ${trip.destination} as PDF...`);
  };

  // Filtered trips
  const filteredTrips = trips.filter((trip) => {
    const matchesFilter = activeFilter === 'All' || trip.status === activeFilter;
    const matchesSearch = trip.destination.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-8 animate-fade-in text-xs font-semibold">
      
      {/* Title block */}
      <div>
        <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-violet-400" />
          <span>My Travel Board</span>
        </h2>
        <p className="text-slate-400 text-[11px] font-semibold mt-1">
          Manage, replicate, or coordinate your active and historical itineraries
        </p>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-900/60 border border-white/10 p-4 rounded-2xl">
        {/* Filters Tabs */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
          {filters.map((flt) => (
            <button
              key={flt}
              onClick={() => setActiveFilter(flt)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all shrink-0 ${
                activeFilter === flt 
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md' 
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {flt}
            </button>
          ))}
        </div>

        {/* Search Input bar */}
        <div className="relative w-full sm:w-80">
          <span className="absolute left-3.5 top-3.5 text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search destination..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-950/60 border border-white/10 rounded-xl text-white placeholder-slate-500 font-semibold focus:outline-none focus:border-violet-500 text-xs"
          />
        </div>
      </div>

      {/* Trips list grid */}
      {filteredTrips.length === 0 ? (
        <div className="p-16 text-center bg-slate-900/40 border border-dashed border-white/10 rounded-3xl flex flex-col items-center gap-3">
          <Compass className="w-10 h-10 text-slate-600 animate-pulse" />
          <h3 className="text-white text-sm font-black">No matching trips found</h3>
          <p className="text-slate-500 text-xs max-w-xs font-semibold leading-relaxed">
            There are no trips matching your selected filters or search name. Plan a new itinerary to begin your dashboard journey!
          </p>
          <button
            onClick={() => navigate('/plan-trip')}
            className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg mt-2"
          >
            Start Planner
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredTrips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={deleteTrip}
              onDuplicate={duplicateTrip}
              onDownload={handleDownload}
            />
          ))}
        </div>
      )}

    </div>
  );
}
