import React from 'react';
import { Sparkles, PlaneTakeoff } from 'lucide-react';

export default function Loader({ message = "AI is creating your personalized travel experience..." }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center animate-fade-in">
      <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
        {/* Orbital circles */}
        <div className="absolute inset-0 rounded-full border-4 border-violet-500/10 border-t-violet-500 animate-spin"></div>
        <div className="absolute inset-2 rounded-full border-4 border-cyan-500/10 border-b-cyan-500 animate-spin-reverse duration-1000"></div>
        <div className="absolute inset-4 rounded-full border-4 border-pink-500/10 border-l-pink-500 animate-spin duration-700"></div>
        
        {/* Central Icon */}
        <PlaneTakeoff className="w-8 h-8 text-cyan-400 animate-pulse" />
      </div>
      
      <div className="flex items-center gap-2 text-xl font-bold text-white mb-2">
        <Sparkles className="w-5 h-5 text-violet-400 animate-bounce" />
        <span>Generating AI Itinerary</span>
      </div>
      <p className="text-slate-400 text-sm max-w-sm animate-pulse">
        {message}
      </p>
    </div>
  );
}
