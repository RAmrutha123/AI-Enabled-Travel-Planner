import React from 'react';
import { Calendar, DollarSign, ArrowRight, Star } from 'lucide-react';

export default function DestinationCard({ destination, onExplore }) {
  return (
    <div className="group relative bg-slate-900/60 border border-white/10 hover:border-violet-500/30 rounded-3xl overflow-hidden shadow-xl hover:shadow-violet-950/20 transition-all duration-300 flex flex-col justify-between">
      
      {/* Cover Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={destination.image} 
          alt={destination.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
        
        {/* Country Label */}
        <span className="absolute top-4 left-4 bg-slate-950/60 border border-white/10 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider">
          {destination.hero} {destination.country}
        </span>
      </div>

      {/* Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="text-white text-lg font-black tracking-tight mb-2">{destination.name}</h3>
          <p className="text-slate-400 text-xs font-semibold leading-relaxed mb-4">{destination.desc}</p>
          
          <div className="flex flex-col gap-2 bg-white/5 p-3 rounded-2xl border border-white/5 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>Best time: <strong className="text-white">{destination.bestTime}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-violet-400" />
              <span>Est. budget: <strong className="text-white">{destination.estBudget}</strong></span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={() => onExplore(destination)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-gradient-to-r hover:from-violet-600 hover:to-indigo-600 text-slate-200 hover:text-white rounded-xl border border-white/10 hover:border-transparent text-xs font-bold transition-all"
        >
          <span>Plan a Trip here</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  );
}
