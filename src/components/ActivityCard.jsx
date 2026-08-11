import React from 'react';
import { Clock, Info, Tag, ExternalLink, MapPin } from 'lucide-react';

export default function ActivityCard({ activity, onOpenMap }) {
  const isContingency = activity.isContingency || false;

  return (
    <div className={`relative pl-6 pb-6 border-l ${
      isContingency ? 'border-amber-500/50' : 'border-white/10'
    } last:pb-0`}>
      
      {/* Bullet Point */}
      <div className={`absolute top-1 -left-1.5 w-3 h-3 rounded-full ${
        isContingency ? 'bg-amber-400 ring-4 ring-amber-400/20' : 'bg-violet-500'
      }`}></div>

      {/* Card Wrapper */}
      <div className={`p-4 bg-slate-900/60 rounded-2xl border text-xs font-semibold ${
        isContingency ? 'border-amber-500/30 bg-amber-950/5' : 'border-white/5'
      } flex flex-col sm:flex-row justify-between gap-4 hover:border-white/10 transition-all duration-300`}>
        
        <div className="flex-1 flex flex-col gap-2">
          {/* Time & Title */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-400 font-bold border border-white/5 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {activity.time}
            </span>

            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
              activity.category === 'Food' 
                ? 'bg-pink-500/10 text-pink-300 border border-pink-500/20' 
                : activity.category === 'Leisure' 
                ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20' 
                : 'bg-violet-500/10 text-violet-300 border border-violet-500/20'
            }`}>
              {activity.category}
            </span>

            {isContingency && (
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase font-black">
                Contingency Change
              </span>
            )}
          </div>

          <h5 className="text-white text-sm font-black tracking-tight">{activity.name}</h5>
          
          <p className="text-slate-400 text-[11px] leading-relaxed font-semibold">
            {activity.desc}
          </p>

          {/* Tips block */}
          {activity.insiderTip && (
            <div className="flex gap-1.5 items-start mt-1 p-2.5 bg-white/5 border border-white/5 rounded-xl text-[10px] text-slate-300 font-semibold leading-relaxed">
              <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
              <p>
                <strong className="text-cyan-400 font-extrabold uppercase text-[9px] tracking-wider block mb-0.5">Insider Tip</strong>
                {activity.insiderTip}
              </p>
            </div>
          )}
        </div>

        {/* Travel and map details */}
        <div className="w-full sm:w-44 border-t sm:border-t-0 sm:border-l border-white/5 pt-3 sm:pt-0 sm:pl-4 flex flex-col justify-between gap-3 shrink-0">
          <div className="flex flex-col gap-1.5 text-[10px] text-slate-400">
            {activity.duration && (
              <div className="flex items-center justify-between">
                <span>Duration</span>
                <span className="text-white font-extrabold">{activity.duration}</span>
              </div>
            )}
            {activity.travelTime && activity.travelTime !== '0 mins' && (
              <div className="flex items-center justify-between">
                <span>Travel Time</span>
                <span className="text-cyan-400 font-extrabold">{activity.travelTime}</span>
              </div>
            )}
            {activity.distance && activity.distance !== '0 km' && (
              <div className="flex items-center justify-between">
                <span>Distance</span>
                <span className="text-slate-300 font-extrabold">{activity.distance}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span>Cost Est.</span>
              <span className="text-white font-black">{activity.cost > 0 ? `$${activity.cost}` : 'Free'}</span>
            </div>
          </div>

          {activity.mapQuery && onOpenMap && (
            <button
              onClick={() => onOpenMap(activity.name, activity.mapQuery)}
              className="w-full py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-[10px] font-bold text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1"
            >
              <MapPin className="w-3 h-3 text-cyan-400" />
              <span>Show Route</span>
              <ExternalLink className="w-2.5 h-2.5 ml-0.5" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
