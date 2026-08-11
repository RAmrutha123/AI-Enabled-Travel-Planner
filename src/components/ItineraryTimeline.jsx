import React, { useState } from 'react';
import ActivityCard from './ActivityCard';
import { CalendarDays, DollarSign } from 'lucide-react';

export default function ItineraryTimeline({ days = [], onOpenMap }) {
  const [selectedDay, setSelectedDay] = useState(1);

  if (days.length === 0) return null;

  const currentDayData = days.find(d => d.dayNumber === selectedDay) || days[0];

  return (
    <div className="flex flex-col gap-5">
      
      {/* Day Selector Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-3">
        {days.map((day) => (
          <button
            key={day.dayNumber}
            onClick={() => setSelectedDay(day.dayNumber)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedDay === day.dayNumber
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/10'
                : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            Day {day.dayNumber}
          </button>
        ))}
      </div>

      {/* Selected Day Schedule Details */}
      <div className="bg-slate-950/20 border border-white/5 p-5 rounded-2xl">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-violet-400" />
            <h4 className="text-white text-sm font-black tracking-tight">
              {currentDayData.title || `Day ${selectedDay} Schedule`}
            </h4>
          </div>
          
          <span className="text-[10px] font-bold px-3 py-1 bg-cyan-600/20 text-cyan-300 border border-cyan-500/20 rounded-full flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5" />
            Est. Cost: ${currentDayData.estimatedDayCost}
          </span>
        </div>

        {/* Activity slots vertical alignment */}
        <div className="flex flex-col pt-2 pl-2">
          {currentDayData.activities?.map((activity, index) => (
            <ActivityCard
              key={index}
              activity={activity}
              onOpenMap={onOpenMap}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
