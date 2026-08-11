import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { seedDestinations } from '../services/dbSimulator';
import TripCard from '../components/TripCard';
import DestinationCard from '../components/DestinationCard';
import { 
  Sparkles, Plane, Compass, Hotel, MapPin, FileText, Bell, HelpCircle 
} from 'lucide-react';

export default function Dashboard() {
  const { user, trips, deleteTrip, duplicateTrip } = useAuth();
  const navigate = useNavigate();

  // Find upcoming trips
  const upcomingTrips = trips.filter(t => t.status === 'Upcoming' || t.status === 'Active');

  const handleViewTrip = (trip) => {
    navigate(`/trip/${trip.id}`);
  };

  const handleRecommendExplore = (dest) => {
    // Navigate to plan trip page and auto-fill destination
    navigate('/plan-trip', { state: { prefilledDestination: dest.name } });
  };

  const handleDownload = (trip) => {
    alert(`Downloading itinerary for ${trip.destination} as PDF...`);
  };

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-10 animate-fade-in">
      
      {/* Welcome Header Hero Banner */}
      <div className="relative bg-gradient-to-r from-violet-900/60 to-indigo-900/40 border border-white/10 rounded-3xl p-6 md:p-10 overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none" />
        
        <div className="flex flex-col gap-2 text-center md:text-left z-10">
          <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight">
            Welcome back, {user?.name || 'Traveler'} 👋
          </h2>
          <p className="text-slate-300 font-medium text-xs md:text-sm">
            Plan smarter, travel better. Where would you like to go next?
          </p>
        </div>

        <Link 
          to="/plan-trip"
          className="z-10 px-8 py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-xl shadow-violet-500/25 active:scale-95 transition-all text-xs flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-cyan-300 animate-spin" />
          <span>Plan a New Trip</span>
        </Link>
      </div>

      {/* Quick Actions Cards */}
      <div className="flex flex-col gap-4">
        <h3 className="text-white text-base font-black tracking-tight flex items-center gap-2">
          <span>⚡ Quick Actions</span>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5 text-xs font-bold">
          <Link 
            to="/plan-trip" 
            className="p-4 bg-slate-900/60 hover:bg-slate-900 border border-white/10 hover:border-violet-500/30 rounded-2xl flex flex-col gap-3 items-center text-center transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-violet-600/10 flex items-center justify-center text-violet-400">
              <Plane className="w-5 h-5 -rotate-45" />
            </div>
            <span className="text-slate-200">Plan New Trip</span>
          </Link>

          <Link 
            to="/recommendations" 
            className="p-4 bg-slate-900/60 hover:bg-slate-900 border border-white/10 hover:border-violet-500/30 rounded-2xl flex flex-col gap-3 items-center text-center transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <Compass className="w-5 h-5" />
            </div>
            <span className="text-slate-200">Explore Destinations</span>
          </Link>

          <Link 
            to="/recommendations" 
            className="p-4 bg-slate-900/60 hover:bg-slate-900 border border-white/10 hover:border-violet-500/30 rounded-2xl flex flex-col gap-3 items-center text-center transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-400">
              <Hotel className="w-5 h-5" />
            </div>
            <span className="text-slate-200">Find Hotels</span>
          </Link>

          <Link 
            to="/map" 
            className="p-4 bg-slate-900/60 hover:bg-slate-900 border border-white/10 hover:border-violet-500/30 rounded-2xl flex flex-col gap-3 items-center text-center transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-slate-200">Explore Places</span>
          </Link>

          <Link 
            to="/documents" 
            className="p-4 bg-slate-900/60 hover:bg-slate-900 border border-white/10 hover:border-violet-500/30 rounded-2xl flex flex-col gap-3 items-center text-center transition-all duration-300 hover:-translate-y-1 col-span-2 md:col-span-1"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-slate-200">Travel Documents</span>
          </Link>
        </div>
      </div>

      {/* Upcoming Trips Grid Section */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-base font-black tracking-tight">🧳 Upcoming Trips</h3>
          <Link to="/my-trips" className="text-xs text-cyan-400 hover:underline font-bold">
            View All Trips
          </Link>
        </div>

        {upcomingTrips.length === 0 ? (
          <div className="p-8 text-center bg-slate-900/40 border border-dashed border-white/10 rounded-3xl text-slate-500 text-xs font-semibold">
            No upcoming itineraries yet. Add one in the planner!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingTrips.slice(0, 3).map((trip) => (
              <TripCard
                key={trip.id}
                trip={trip}
                onView={handleViewTrip}
                onDelete={deleteTrip}
                onDuplicate={duplicateTrip}
                onDownload={handleDownload}
              />
            ))}
          </div>
        )}
      </div>

      {/* AI Recommendation Section */}
      <div className="flex flex-col gap-4">
        <h3 className="text-white text-base font-black tracking-tight flex items-center gap-1.5">
          <Sparkles className="w-5 h-5 text-violet-400 animate-pulse" />
          <span>AI Recommendations</span>
        </h3>
        <p className="text-xs text-slate-400 font-semibold -mt-2">
          Tailored destinations matching your active travel settings and preferences
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {seedDestinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              onExplore={handleRecommendExplore}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
