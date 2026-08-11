import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { generateContingencyPlan } from '../services/aiEngine';
import { 
  ShieldAlert, CloudRain, AlertTriangle, ArrowRight, CheckCircle2, XCircle, ArrowLeft, RefreshCw 
} from 'lucide-react';

export default function AlternativePlan() {
  const { tripId } = useParams();
  const { trips, saveTrip } = useAuth();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [contingencyScenario, setContingencyScenario] = useState('Bad Weather Forecast');
  const [contingencyPlan, setContingencyPlan] = useState(null);

  const scenarios = [
    { name: 'Bad Weather Forecast', icon: '🌧️', desc: 'Rain shower forecasts in the area. AI redirects outdoor tours to covered historical galleries.' },
    { name: 'Flight Delay / Cancellation', icon: '✈️', desc: 'Main airline route delayed. AI schedules airport transit via express metro route.' },
    { name: 'Hotel Overbooking Check', icon: '🏨', desc: 'Original rooms unavailable. AI swaps to equal-tiered boutique hotel alternatives.' }
  ];

  useEffect(() => {
    const matched = trips.find(t => t.id === tripId);
    if (matched) {
      setTrip(matched);
      // Generate contingency plan
      if (matched.itineraryData) {
        const alt = generateContingencyPlan(matched.itineraryData, contingencyScenario);
        setContingencyPlan(alt);
      }
    }
  }, [tripId, trips, contingencyScenario]);

  if (!trip || !contingencyPlan) {
    return (
      <div className="max-w-md mx-auto text-center p-8 bg-slate-900 border border-white/10 rounded-3xl mt-12 text-slate-400 font-semibold text-xs flex flex-col items-center gap-3">
        <AlertTriangle className="w-10 h-10 text-amber-400" />
        <h3>Itinerary Data Missing</h3>
        <button onClick={() => navigate('/my-trips')} className="px-5 py-2 bg-white/5 rounded-xl border border-white/10 mt-2">
          Back to Trips
        </button>
      </div>
    );
  }

  const handleAcceptAlternative = () => {
    // Save updated itinerary to trip database
    const updatedTrip = {
      ...trip,
      itineraryData: contingencyPlan
    };
    saveTrip(contingencyPlan);
    alert('AI Alternative itinerary applied successfully! Your day schedules have been dynamically re-routed.');
    navigate(`/trip/${trip.id}`);
  };

  const handleKeepOriginal = () => {
    alert('Retained original schedule options.');
    navigate(`/trip/${trip.id}`);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 animate-fade-in text-xs font-semibold">
      
      {/* Back button */}
      <div>
        <button 
          onClick={() => navigate(`/trip/${trip.id}`)}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 rounded-xl font-bold transition-all flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Trip Details</span>
        </button>
      </div>

      {/* Contingency header */}
      <div className="bg-slate-900/60 border border-amber-500/30 p-6 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex gap-3.5 items-start">
          <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-amber-400 shrink-0">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-white text-lg font-black tracking-tight">AI Dynamic Re-routing</h2>
            <p className="text-slate-400 text-xs mt-1 font-semibold">
              Reroute your travel coordinates dynamically during unexpected disruptions
            </p>
          </div>
        </div>

        {/* Scenario selection slider */}
        <select
          value={contingencyScenario}
          onChange={(e) => setContingencyScenario(e.target.value)}
          className="px-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white font-bold focus:outline-none text-[11px]"
        >
          {scenarios.map((sc) => (
            <option key={sc.name} value={sc.name}>
              {sc.icon} {sc.name}
            </option>
          ))}
        </select>
      </div>

      <p className="text-slate-400 text-xs font-semibold bg-white/5 p-3 rounded-2xl border border-white/5 -mt-4">
        💡 <strong className="text-white uppercase tracking-wider text-[10px]">Active Scenario:</strong> {scenarios.find(s => s.name === contingencyScenario)?.desc}
      </p>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Original schedule preview */}
        <div className="bg-slate-900/60 border border-white/5 p-5 rounded-3xl flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2 text-slate-300 font-extrabold">
            <XCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>Affected Original Schedule</span>
          </div>

          <div className="flex flex-col gap-3">
            {trip.itineraryData?.days?.[0]?.activities?.slice(0, 3).map((act, index) => (
              <div key={index} className="p-3 bg-white/5 border border-white/5 rounded-xl opacity-75">
                <span className="text-[10px] text-slate-500 font-extrabold">{act.time}</span>
                <h5 className="text-slate-300 font-bold text-xs mt-0.5">{act.name}</h5>
                <p className="text-[10px] text-slate-400 mt-1 font-semibold line-clamp-2">{act.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Alternative schedule preview */}
        <div className="bg-slate-900/60 border border-violet-500/20 p-5 rounded-3xl flex flex-col gap-4">
          <div className="flex items-center gap-2 border-b border-violet-500/20 pb-2 text-cyan-300 font-extrabold">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 animate-bounce" />
            <span>AI Optimized Alternative</span>
          </div>

          <div className="flex flex-col gap-3">
            {contingencyPlan.days?.[0]?.activities?.slice(0, 3).map((act, index) => (
              <div 
                key={index} 
                className={`p-3 rounded-xl border text-xs font-semibold ${
                  act.isContingency 
                    ? 'bg-amber-950/10 border-amber-500/30' 
                    : 'bg-white/5 border-white/5'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-500 font-extrabold">{act.time}</span>
                  {act.isContingency && (
                    <span className="text-[8px] bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded px-1.5 font-black uppercase">
                      Updated Alternative
                    </span>
                  )}
                </div>
                <h5 className="text-white font-bold text-xs mt-0.5">{act.name}</h5>
                <p className="text-[10px] text-slate-400 mt-1 font-semibold leading-relaxed">{act.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Decision Buttons */}
      <div className="flex justify-end gap-3 mt-4">
        <button
          onClick={handleKeepOriginal}
          className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-bold rounded-2xl transition-all"
        >
          Keep Original Plan
        </button>

        <button
          onClick={handleAcceptAlternative}
          className="px-8 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-xl shadow-violet-500/25 active:scale-95 transition-all"
        >
          Accept Alternative
        </button>
      </div>

    </div>
  );
}
