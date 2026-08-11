import React from 'react';
import { Star, MapPin, Check, ExternalLink } from 'lucide-react';

export default function HotelCard({ hotel, onOpenMap, onBook }) {
  return (
    <div className="bg-slate-900/60 border border-white/10 hover:border-white/15 rounded-3xl overflow-hidden shadow-lg flex flex-col sm:flex-row transition-all duration-300">
      
      {/* Hotel Image */}
      <div className="w-full sm:w-48 h-40 sm:h-auto overflow-hidden relative">
        <img 
          src={hotel.image} 
          alt={hotel.name} 
          className="w-full h-full object-cover"
        />
        {/* Rating tag */}
        <div className="absolute top-3 left-3 bg-slate-950/80 border border-white/10 px-2 py-0.5 rounded-full text-[10px] text-yellow-400 font-extrabold flex items-center gap-1 shadow-lg">
          <Star className="w-3.5 h-3.5 fill-current" />
          <span>{hotel.rating}</span>
        </div>
      </div>

      {/* Hotel Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex justify-between items-start gap-2">
            <h4 className="text-white text-base font-black tracking-tight">{hotel.name}</h4>
            <span className="text-[10px] px-2 py-0.5 bg-violet-600/20 text-violet-300 border border-violet-500/25 rounded-full font-bold uppercase">
              {hotel.type || 'Hotel'}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1 font-semibold">
            <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">{hotel.address}</span>
          </div>

          {/* Amenities checklist */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {hotel.amenities?.map((amenity, idx) => (
              <span 
                key={idx} 
                className="text-[9px] font-bold text-slate-300 bg-white/5 border border-white/5 px-2 py-0.5 rounded-md flex items-center gap-1"
              >
                <Check className="w-2.5 h-2.5 text-emerald-400" />
                {amenity}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-1">
          <div>
            <span className="text-white text-base font-black">${hotel.pricePerNight}</span>
            <span className="text-[10px] text-slate-500 font-bold"> / night</span>
          </div>

          <div className="flex gap-2">
            {onOpenMap && (
              <button
                onClick={() => onOpenMap(`Hotel: ${hotel.name}`, hotel.mapQuery)}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-bold text-slate-300 hover:text-white transition-all flex items-center gap-1"
              >
                <span>Show Map</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            )}
            
            <button
              onClick={() => onBook ? onBook(hotel) : alert(`Redirecting to book: ${hotel.name}`)}
              className="px-4 py-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-[10px] font-bold shadow-lg shadow-violet-500/10 transition-all active:scale-95"
            >
              Book Room
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
