import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Compass, ChevronRight, Info, Eye, Map, ArrowRight, Volume2 } from 'lucide-react';

export default function MapSection({ title = "Trip Route", query = "", points = [] }) {
  // Setup default points if empty
  const mapPoints = points.length > 0 ? points : [
    { name: 'Scandic Oslo City (Hotel)', type: 'Hotel', coordinates: '59.9127° N, 10.7460° E', desc: 'Maridalsveien 2, 0170 Oslo, Norway' },
    { name: 'Oslofjord Fjord Cruise', type: 'Attraction', coordinates: '59.9270° N, 10.7015° E', desc: 'Oslo Waterfront Cruise Harbour' },
    { name: 'Vigeland Sculpture Park', type: 'Attraction', coordinates: '59.9270° N, 10.7015° E', desc: 'Nobels gate 32, 0268 Oslo' },
    { name: 'Akershus Fortress', type: 'Attraction', coordinates: '59.9075° N, 10.7368° E', desc: '0150 Oslo, Norway' }
  ];

  const [selectedPoint, setSelectedPoint] = useState(mapPoints[0]);
  const [isNavigating, setIsNavigating] = useState(false);
  const [voiceText, setVoiceText] = useState('Voice guidance standing by. Select a waypoint to scan coordinates.');

  // Simulated Voice Guidance messages
  const voiceMessages = {
    'Hotel': 'Welcome to Scandic Oslo City. Checking reservation files. Departure paths are synchronized to the transit hubs.',
    'Attraction': 'Rerouting GPS path towards coordinates. Take Metro Line 1. Walking distance to entrance gate is 500 meters.',
    'default': 'Navigation active. Proceeding along the highlighted coordinates route. Keep straight for 1.5 kilometers.'
  };

  // Update voice text whenever selection changes
  useEffect(() => {
    if (isNavigating) {
      const msg = voiceMessages[selectedPoint.type] || `GPS Alert: Direct route guidance activated to ${selectedPoint.name}. Distance 5.8 km.`;
      setVoiceText(msg);
    } else {
      setVoiceText('Voice guidance standby. Click Navigate to start live audible route tracking.');
    }
  }, [selectedPoint, isNavigating]);

  // Turn-by-turn simulation based on selected point
  const getDirections = (pt) => {
    if (pt.type === 'Hotel') {
      return [
        { text: 'Start at hotel lobby.', dist: '0 m' },
        { text: 'Verify reservation details and grab local transport pass.', dist: '50 m' }
      ];
    }
    return [
      { text: `Depart from hotel accommodation. Head South-East toward transit terminal.`, dist: '400 m' },
      { text: `Board Train Line L1 toward ${pt.name}.`, dist: '3.2 km' },
      { text: `Arrive at station block, walk 5 minutes toward main entrance gate.`, dist: '600 m' },
      { text: `Arrive at destination: ${pt.name}.`, dist: '100 m' }
    ];
  };

  const handleStartNavigation = () => {
    setIsNavigating(true);
    // Play sound or log alert
    alert(`Audible GPS Navigation loaded: "Route guidance active towards ${selectedPoint.name}."`);
  };

  return (
    <div className="w-full bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row min-h-[500px]">
      
      {/* Sidebar Panel: Explorer & Directions */}
      <div className="w-full lg:w-96 bg-slate-950/60 p-5 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-5 select-none">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-cyan-400 animate-spin-slow" />
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-200">Routes Explorer</h4>
          </div>
          
          {/* Scrollable list of points */}
          <div className="flex flex-col gap-2.5 max-h-[220px] overflow-y-auto pr-1">
            {mapPoints.map((pt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSelectedPoint(pt);
                  setIsNavigating(false);
                }}
                className={`w-full text-left p-3 rounded-2xl border text-xs transition-all flex flex-col gap-1 ${
                  selectedPoint?.name === pt.name 
                    ? 'bg-violet-600/20 border-violet-500 text-white shadow-lg' 
                    : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <div className="flex justify-between items-center gap-2">
                  <span className="font-extrabold truncate max-w-[170px]">{pt.name}</span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/10 font-bold uppercase shrink-0">
                    {pt.type}
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono tracking-tight truncate">{pt.coordinates}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Directions instructions */}
        <div className="flex-1 flex flex-col gap-3 min-h-[150px] bg-slate-950/40 p-4 rounded-2xl border border-white/5">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-cyan-400 tracking-wider">
              <Info className="w-4 h-4" />
              <span>Turn-by-Turn GPS</span>
            </div>
            {isNavigating && (
              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-black uppercase animate-pulse">
                Active Live
              </span>
            )}
          </div>

          <div className="flex flex-col gap-3 overflow-y-auto max-h-[140px] text-[11px] font-semibold text-slate-300 pr-1">
            {getDirections(selectedPoint).map((step, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                <span className="w-4.5 h-4.5 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-[9px] font-bold text-slate-400 shrink-0">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <p className="leading-relaxed">{step.text}</p>
                  <span className="text-[9px] text-slate-500 font-bold font-mono mt-0.5 block">{step.dist}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Location coordinates info */}
        {selectedPoint && (
          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-white/5 text-[10px] leading-relaxed">
            <span className="text-slate-500 block font-bold uppercase tracking-wider text-[8px] mb-1">Target Address</span>
            <span className="text-slate-200 font-extrabold block text-[11px]">{selectedPoint.name}</span>
            <span className="text-slate-400 font-semibold block mt-0.5">{selectedPoint.desc}</span>
          </div>
        )}
      </div>

      {/* Styled Map Graphic backdrop canvas */}
      <div className="flex-1 relative bg-slate-950/30 flex items-center justify-center p-6 min-h-[350px]">
        
        {/* Requirement #1: Dynamic Voice Guidance Feedback Screen */}
        <div className={`absolute top-5 inset-x-5 p-4 bg-slate-900/90 border rounded-2xl shadow-xl flex items-center gap-3.5 z-20 transition-all ${
          isNavigating ? 'border-cyan-500/40' : 'border-white/10 bg-slate-900/85'
        }`}>
          <div className="relative shrink-0 flex items-center justify-center p-2 bg-white/5 rounded-xl border border-white/5">
            <Volume2 className={`w-5 h-5 ${isNavigating ? 'text-cyan-400 animate-bounce' : 'text-slate-500'}`} />
            {isNavigating && (
              <span className="absolute inset-0 rounded-xl border border-cyan-400/40 animate-ping"></span>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <span className={`text-[9px] font-black uppercase tracking-wider block ${
              isNavigating ? 'text-cyan-400' : 'text-slate-500'
            }`}>
              {isNavigating ? '🗣️ GPS Voice Navigation Active' : '🔊 GPS Voice Assist Standby'}
            </span>
            <p className="text-white text-[11px] font-extrabold leading-relaxed mt-0.5 truncate max-w-[280px] md:max-w-md">
              "{voiceText}"
            </p>
          </div>
        </div>

        {/* Styled Grid lines */}
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-10 pointer-events-none">
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-cyan-500"></div>
          ))}
        </div>

        {/* Stylized SVG Map Graphics (Streets, Rivers, Parks) */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 0 100 Q 150 120 300 180 T 600 350 T 900 400" fill="none" stroke="#06b6d4" strokeWidth="60" strokeLinecap="round" opacity="0.4" />
          <line x1="50" y1="0" x2="350" y2="500" stroke="#8b5cf6" strokeWidth="8" strokeLinecap="round" opacity="0.5" />
          <line x1="0" y1="200" x2="900" y2="280" stroke="#8b5cf6" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
          <line x1="200" y1="100" x2="500" y2="120" stroke="#ffffff" strokeWidth="2" opacity="0.3" />
          <line x1="400" y1="200" x2="420" y2="400" stroke="#ffffff" strokeWidth="2" opacity="0.3" />
          <rect x="100" y="300" width="180" height="120" rx="30" fill="#10b981" opacity="0.25" />
          <circle cx="650" cy="120" r="70" fill="#10b981" opacity="0.2" />
        </svg>

        {/* Map Coordinates overlay and Pins */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="absolute -translate-y-16 -translate-x-28 flex flex-col items-center">
            <div className="px-2.5 py-1 rounded-xl bg-slate-900 border border-white/15 text-[9px] font-bold text-white mb-1 shadow-lg shadow-black/80 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-ping"></span>
              <span>Hotel Start</span>
            </div>
            <MapPin className="w-6 h-6 text-violet-500 drop-shadow-[0_0_8px_rgba(139,92,246,0.8)] fill-violet-950" />
          </div>

          <div className="absolute translate-y-16 translate-x-24 flex flex-col items-center">
            <div className="px-2.5 py-1 rounded-xl bg-slate-900 border border-white/15 text-[9px] font-bold text-white mb-1 shadow-lg shadow-black/80 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
              <span>{selectedPoint?.name ? selectedPoint.name.split(' (')[0] : 'Target'}</span>
            </div>
            <MapPin className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] fill-cyan-950" />
          </div>
        </div>

        {/* Status Dashboard overlay */}
        <div className="absolute bottom-5 right-5 left-5 md:left-auto bg-slate-900/90 border border-white/10 backdrop-blur-xl px-5 py-4 rounded-2xl shadow-2xl flex flex-wrap items-center justify-between gap-4 text-xs font-semibold select-none">
          <div className="flex gap-4">
            <div>
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block">Est. Proximity</span>
              <span className="text-white text-sm font-black">5.8 km</span>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div>
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block">Transit duration</span>
              <span className="text-cyan-400 text-sm font-black">14 mins</span>
            </div>
          </div>
          
          <button 
            type="button"
            onClick={handleStartNavigation}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl shadow-xl shadow-violet-500/25 active:scale-95 transition-all text-xs font-black"
          >
            <Navigation className="w-4 h-4 -rotate-45" />
            Navigate
          </button>
        </div>
      </div>

    </div>
  );
}
