import React from 'react';
import { Calendar, DollarSign, Users, Eye, Edit2, Trash2, Copy, Download, MapPin } from 'lucide-react';

export default function TripCard({ trip, onView, onEdit, onDelete, onDuplicate, onDownload }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Upcoming': return 'bg-violet-500/20 text-violet-300 border-violet-500/30';
      case 'Completed': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'Saved': return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
      default: return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
    }
  };

  return (
    <div className="group relative bg-slate-900/60 border border-white/10 hover:border-white/20 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
      
      {/* Top Image Section */}
      <div className="relative h-44 w-full overflow-hidden">
        <img 
          src={trip.image} 
          alt={trip.destination} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
        
        {/* Status Badge */}
        <span className={`absolute top-4 right-4 px-3 py-1 text-[10px] font-bold rounded-full border uppercase tracking-wider ${getStatusColor(trip.status)}`}>
          {trip.status}
        </span>

        {/* Location Header Title Overlay */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
          <MapPin className="w-4.5 h-4.5 text-cyan-400" />
          <h3 className="text-white text-base font-black tracking-tight">{trip.destination}</h3>
        </div>
      </div>

      {/* Body Details */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-y-2 text-xs font-semibold text-slate-400">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-500" />
              <span>{trip.days} Days</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-slate-500" />
              <span className="truncate">{trip.companionType}</span>
            </div>
            <div className="flex items-center gap-1.5 col-span-2">
              <span className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">Dates:</span>
              <span className="text-slate-300 truncate">{trip.dates}</span>
            </div>
          </div>
        </div>

        {/* Price & Primary Action */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <div>
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block">Est. Cost</span>
            <span className="text-slate-100 font-extrabold text-sm tracking-tight">${trip.totalCostEst}</span>
          </div>
          
          <button 
            onClick={() => onView(trip)}
            className="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-500/20 active:scale-95 transition-all"
          >
            <Eye className="w-3.5 h-3.5" />
            View Details
          </button>
        </div>

        {/* Quick Toolbar (Edit, Delete, Duplicate, Download) */}
        <div className="flex items-center justify-between border-t border-white/5 pt-3">
          <div className="flex gap-2">
            {onEdit && (
              <button 
                onClick={() => onEdit(trip)}
                className="p-2 bg-white/5 hover:bg-white/10 hover:text-cyan-400 text-slate-400 rounded-xl transition-all"
                title="Edit Plan"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            )}
            {onDuplicate && (
              <button 
                onClick={() => onDuplicate(trip.id)}
                className="p-2 bg-white/5 hover:bg-white/10 hover:text-violet-400 text-slate-400 rounded-xl transition-all"
                title="Duplicate Trip"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            )}
            {onDownload && (
              <button 
                onClick={() => onDownload(trip)}
                className="p-2 bg-white/5 hover:bg-white/10 hover:text-emerald-400 text-slate-400 rounded-xl transition-all"
                title="Download Itinerary"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {onDelete && (
            <button 
              onClick={() => onDelete(trip.id)}
              className="p-2 bg-white/5 hover:bg-red-500/25 text-slate-400 hover:text-red-400 rounded-xl transition-all"
              title="Delete Trip"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
