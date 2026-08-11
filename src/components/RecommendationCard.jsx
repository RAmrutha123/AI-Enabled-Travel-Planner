import React from 'react';
import { Sparkles, MapPin, DollarSign, Star, Compass } from 'lucide-react';

export default function RecommendationCard({ item, type = "Destination", reason, onSelect }) {
  return (
    <div className="bg-slate-900/60 border border-white/10 hover:border-violet-500/30 rounded-3xl p-5 flex flex-col justify-between gap-4 transition-all duration-300">
      
      <div>
        {/* Category Header */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-[9px] uppercase tracking-widest font-black text-cyan-400 bg-cyan-950/20 px-2 py-0.5 rounded-md border border-cyan-500/20">
            {type}
          </span>
          {item.rating && (
            <span className="text-[10px] font-bold text-yellow-400 flex items-center gap-0.5">
              <Star className="w-3 h-3 fill-current" />
              {item.rating}
            </span>
          )}
        </div>

        {/* Title */}
        <h4 className="text-white text-base font-black tracking-tight mb-2 flex items-center gap-1.5">
          <Compass className="w-4 h-4 text-violet-400 shrink-0" />
          {item.name || item.title}
        </h4>

        {/* Details Subheading */}
        {item.address && (
          <p className="text-slate-400 text-[10px] flex items-center gap-1 mb-2 font-semibold">
            <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="truncate">{item.address}</span>
          </p>
        )}

        {item.pricePerNight && (
          <p className="text-slate-300 text-xs font-bold mb-3">
            Price: <strong className="text-white">${item.pricePerNight} / night</strong>
          </p>
        )}

        {/* Why recommended explanation box */}
        <div className="mt-3 p-3 bg-violet-950/15 border border-violet-500/20 rounded-2xl text-[10px] text-slate-300 leading-relaxed font-semibold">
          <div className="flex items-center gap-1 text-[9px] font-black uppercase text-violet-400 tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Smart Recommendation Reason</span>
          </div>
          <p>{reason || "Matches your interest in culture and budget limitations."}</p>
        </div>
      </div>

      {/* Explore Button */}
      {onSelect && (
        <button
          onClick={() => onSelect(item)}
          className="w-full py-2 bg-white/5 hover:bg-gradient-to-r hover:from-violet-600 hover:to-indigo-600 border border-white/10 hover:border-transparent text-white rounded-xl text-xs font-bold transition-all"
        >
          Explore / Select
        </button>
      )}

    </div>
  );
}
