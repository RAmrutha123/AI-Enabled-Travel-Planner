import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MapSection from '../components/MapSection';
import { Compass, Map, Search, ArrowLeft } from 'lucide-react';

export default function MapNavigation() {
  const routerLocation = useLocation();
  const navigate = useNavigate();
  
  const [mapTitle, setMapTitle] = useState('Explore Local Coordinates');
  const [mapQuery, setMapQuery] = useState('');
  const [mapPoints, setMapPoints] = useState([]);

  useEffect(() => {
    // Check if target points are passed in router location state (e.g. from TripDetails or Itinerary)
    if (routerLocation.state?.targetTitle && routerLocation.state?.targetQuery) {
      setMapTitle(routerLocation.state.targetTitle);
      setMapQuery(routerLocation.state.targetQuery);
      setMapPoints([
        { name: routerLocation.state.targetTitle, type: 'Target Destination', coordinates: '59.9127° N, 10.7460° E', desc: 'Direct route navigation requested.' }
      ]);
    } else {
      // Pre-seed default Oslo locations
      setMapPoints([
        { name: 'Scandic Oslo City (Hotel)', type: 'Hotel', coordinates: '59.9127° N, 10.7460° E', desc: 'Maridalsveien 2, 0170 Oslo, Norway' },
        { name: 'Vigeland Sculpture Park (Attraction)', type: 'Attraction', coordinates: '59.9270° N, 10.7015° E', desc: 'Gustav Vigeland art grounds' },
        { name: 'Akershus Fortress (Attraction)', type: 'Attraction', coordinates: '59.9075° N, 10.7368° E', desc: 'Medieval castle protective walls' },
        { name: 'Green Garden Bistro (Dining)', type: 'Restaurant', coordinates: '59.9102° N, 10.7420° E', desc: 'Simulated local organic culinary menu' }
      ]);
    }
  }, [routerLocation]);

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-8 animate-fade-in text-xs font-semibold">
      
      {/* Header back */}
      <div className="flex justify-between items-center">
        <button 
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 rounded-xl font-bold transition-all flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      {/* Map title block */}
      <div>
        <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
          <Map className="w-5 h-5 text-violet-400" />
          <span>Navigation & Routing</span>
        </h2>
        <p className="text-slate-400 text-[11px] font-semibold mt-1">
          Calculate distance routes, view coordinates, and trace travel duration between hotspots
        </p>
      </div>

      {/* Map display */}
      <MapSection 
        title={mapTitle}
        query={mapQuery}
        points={mapPoints}
      />

    </div>
  );
}
