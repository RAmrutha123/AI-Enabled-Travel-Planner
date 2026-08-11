import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { generateItinerary } from '../services/aiEngine';
import Loader from '../components/Loader';
import { 
  MapPin, Calendar, Users, DollarSign, Tag, Sparkles, Navigation, Plus, Minus
} from 'lucide-react';

export default function PlanTrip() {
  const { setActiveItinerary, saveTrip } = useAuth();
  const navigate = useNavigate();
  const routerLocation = useLocation();

  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);

  // Prefill check from recommendations redirection
  useEffect(() => {
    if (routerLocation.state?.prefilledDestination) {
      setDestination(routerLocation.state.prefilledDestination);
    }
  }, [routerLocation]);

  // Step 1 - Destination
  const [destination, setDestination] = useState('Oslo');
  const [showDropdown, setShowDropdown] = useState(false);
  const popularLocations = ['Oslo, Norway', 'Tokyo, Japan', 'Paris, France', 'Bali, Indonesia'];

  // Step 2 - Dates
  const [startDate, setStartDate] = useState('2026-08-15');
  const [endDate, setEndDate] = useState('2026-08-17');
  const [days, setDays] = useState(2);

  // Recalculate days based on dates
  useEffect(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (!isNaN(start) && !isNaN(end) && end >= start) {
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      setDays(diffDays);
    }
  }, [startDate, endDate]);

  // Step 3 - Travelers
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [companionType, setCompanionType] = useState('Solo Adventure');
  const companionOptions = [
    { name: 'Solo Adventure', desc: 'Single explorer traveling alone' },
    { name: 'Romantic Getaway', desc: 'Vacation for couples' },
    { name: 'Family Fun', desc: 'Kid-friendly coordinates and attractions' },
    { name: 'Friends\' Escapade', desc: 'Group travel with high energy' },
    { name: 'Business Trip', desc: 'Mix of work meetings and light leisure' }
  ];

  // Step 4 - Budget
  const [totalBudget, setTotalBudget] = useState('2000');
  const [currency, setCurrency] = useState('USD');
  const [budgetTier, setBudgetTier] = useState('Moderate');
  const budgetTiers = [
    { name: 'Budget-Friendly', desc: 'Economy hotels and free/low-cost sightseeing' },
    { name: 'Moderate', desc: 'Standard hotels, balanced dining and museums' },
    { name: 'Luxury', desc: 'Five-star resorts, private travel, and premium dining' }
  ];

  // Step 5 - Preferences
  const [accommodation, setAccommodation] = useState('Hotel');
  const [food, setFood] = useState('No Preference');
  const [transport, setTransport] = useState('Public Transit');
  const [selectedTags, setSelectedTags] = useState(['Nature', 'Culture']);

  const activityOptions = ['Adventure', 'Culture', 'Nature', 'Shopping', 'Relaxation', 'Nightlife'];

  const toggleTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleAutocompleteSelect = (loc) => {
    setDestination(loc);
    setShowDropdown(false);
  };

  const handleCurrentLocation = () => {
    setDestination('Your Location (Simulated)');
  };

  const handleGenerate = () => {
    setIsGenerating(true);

    // Simulate AI generation process with loading timer
    setTimeout(() => {
      const result = generateItinerary({
        destination,
        days,
        startDate,
        endDate,
        adults,
        children,
        companionType,
        budgetTier,
        totalBudget,
        currency,
        accommodation,
        food,
        transport,
        activities: selectedTags
      });

      setActiveItinerary(result);
      saveTrip(result); // Auto-save generated trip
      setIsGenerating(false);
      navigate('/itinerary');
    }, 2500);
  };

  if (isGenerating) {
    return (
      <div className="max-w-md mx-auto bg-slate-900 border border-white/10 p-10 rounded-3xl mt-12 shadow-2xl">
        <Loader message={`AI is analyzing flights, hotels, and mapping local routes in ${destination} for a ${days}-day ${budgetTier} tier trip...`} />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-slate-900/60 border border-white/10 rounded-3xl shadow-xl overflow-hidden p-6 md:p-8 animate-fade-in">
      
      {/* Wizard Progress Header */}
      <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-1.5">
            <Sparkles className="w-5 h-5 text-violet-400 animate-pulse" />
            <span>Create AI Itinerary</span>
          </h2>
          <p className="text-slate-400 text-[11px] font-semibold mt-1">
            Step {currentStep} of 6 — Fill details for custom travel plan
          </p>
        </div>

        {/* Numeric Indicators */}
        <div className="flex items-center gap-1.5 font-mono text-xs">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div 
              key={idx} 
              className={`w-5 h-5 rounded-full flex items-center justify-center font-bold border transition-all ${
                currentStep === idx + 1 
                  ? 'bg-violet-600 border-violet-500 text-white' 
                  : currentStep > idx + 1 
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' 
                  : 'bg-white/5 border-white/10 text-slate-500'
              }`}
            >
              {idx + 1}
            </div>
          ))}
        </div>
      </div>

      {/* STEP 1: DESTINATION */}
      {currentStep === 1 && (
        <div className="flex flex-col gap-5 text-xs font-semibold animate-slide-in">
          <h3 className="text-white text-sm font-black uppercase tracking-wider">Where would you like to travel?</h3>
          
          <div className="flex flex-col gap-2 relative">
            <label className="text-slate-300 font-bold">Search Destination</label>
            <div className="relative">
              <span className="absolute left-3.5 top-3.5 text-slate-500">
                <MapPin className="w-4.5 h-4.5 text-violet-400" />
              </span>
              <input 
                type="text"
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
                className="w-full pl-10 pr-24 py-3 bg-slate-950/60 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                placeholder="Search country, city, airport..."
              />
              <button 
                type="button"
                onClick={handleCurrentLocation}
                className="absolute right-2 top-2 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-xl text-[10px] text-cyan-400 flex items-center gap-1"
              >
                <Navigation className="w-3 h-3" />
                Current
              </button>
            </div>

            {showDropdown && (
              <div className="absolute top-[72px] inset-x-0 bg-slate-950 border border-white/10 rounded-2xl p-2.5 shadow-2xl z-50 flex flex-col gap-1">
                {popularLocations.map((loc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAutocompleteSelect(loc.split(',')[0])}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-white/5 rounded-xl text-slate-300 hover:text-white flex items-center gap-2 border border-transparent"
                  >
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span>{loc}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-2">
            <span className="text-slate-500 font-bold block mb-2.5 uppercase tracking-wider text-[10px]">Popular suggestions</span>
            <div className="flex flex-wrap gap-2">
              {['Tokyo', 'Paris', 'Bali', 'Oslo'].map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setDestination(loc)}
                  className={`px-4.5 py-2 rounded-full border text-[11px] font-bold transition-all ${
                    destination === loc 
                      ? 'bg-violet-600/20 border-violet-500 text-white' 
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: DATES */}
      {currentStep === 2 && (
        <div className="flex flex-col gap-5 text-xs font-semibold animate-slide-in">
          <h3 className="text-white text-sm font-black uppercase tracking-wider">Select Travel Dates</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Start Date</label>
              <div className="relative">
                <input 
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-950/60 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">End Date</label>
              <div className="relative">
                <input 
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-950/60 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex items-center justify-between mt-3 text-xs font-bold">
            <div className="flex items-center gap-2 text-slate-300">
              <Calendar className="w-5 h-5 text-cyan-400" />
              <span>Calculated Total Duration</span>
            </div>
            <span className="text-sm font-black text-cyan-400">{days} Days</span>
          </div>
        </div>
      )}

      {/* STEP 3: TRAVELERS */}
      {currentStep === 3 && (
        <div className="flex flex-col gap-5 text-xs font-semibold animate-slide-in">
          <h3 className="text-white text-sm font-black uppercase tracking-wider">Who is traveling?</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-950/60 border border-white/10 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-white font-bold text-sm">Adults</span>
                <span className="text-[10px] text-slate-500 block">Age 13+</span>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  type="button" 
                  disabled={adults <= 1}
                  onClick={() => setAdults(adults - 1)}
                  className="p-1.5 bg-white/5 hover:bg-white/10 disabled:opacity-30 rounded-lg text-slate-300 border border-white/10"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-white font-bold text-sm w-4 text-center">{adults}</span>
                <button 
                  type="button" 
                  onClick={() => setAdults(adults + 1)}
                  className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-slate-300 border border-white/10"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-slate-950/60 border border-white/10 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-white font-bold text-sm">Children</span>
                <span className="text-[10px] text-slate-500 block">Age 0-12</span>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  type="button" 
                  disabled={children <= 0}
                  onClick={() => setChildren(children - 1)}
                  className="p-1.5 bg-white/5 hover:bg-white/10 disabled:opacity-30 rounded-lg text-slate-300 border border-white/10"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-white font-bold text-sm w-4 text-center">{children}</span>
                <button 
                  type="button" 
                  onClick={() => setChildren(children + 1)}
                  className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-slate-300 border border-white/10"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-slate-300 font-bold">Companion Structure</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {companionOptions.map((opt) => (
                <button
                  key={opt.name}
                  type="button"
                  onClick={() => setCompanionType(opt.name)}
                  className={`text-left p-3.5 rounded-2xl border transition-all ${
                    companionType === opt.name 
                      ? 'bg-violet-600/20 border-violet-500 text-white' 
                      : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <h4 className="font-extrabold text-[12px]">{opt.name}</h4>
                  <p className="text-[10px] text-slate-400 mt-1 font-semibold leading-relaxed">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: BUDGET */}
      {currentStep === 4 && (
        <div className="flex flex-col gap-5 text-xs font-semibold animate-slide-in">
          <h3 className="text-white text-sm font-black uppercase tracking-wider">What is your Budget plan?</h3>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Total Budget Limit</label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-slate-500">
                  <DollarSign className="w-4 h-4 text-cyan-400" />
                </span>
                <input 
                  type="number"
                  value={totalBudget}
                  onChange={(e) => setTotalBudget(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-950/60 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                  placeholder="e.g. 2000"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="INR">INR (₹)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-slate-300 font-bold">Comfort & Budget Tier</span>
            <div className="flex flex-col gap-3">
              {budgetTiers.map((tier) => (
                <button
                  key={tier.name}
                  type="button"
                  onClick={() => setBudgetTier(tier.name)}
                  className={`text-left p-4 rounded-2xl border transition-all flex justify-between items-center gap-4 ${
                    budgetTier === tier.name 
                      ? 'bg-violet-600/20 border-violet-500 text-white' 
                      : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <h4 className="font-extrabold text-[12px]">{tier.name}</h4>
                    <p className="text-[10px] text-slate-400 mt-1 font-semibold leading-relaxed">{tier.desc}</p>
                  </div>
                  <span className="text-base">
                    {tier.name === 'Budget-Friendly' ? '💵' : tier.name === 'Moderate' ? '⚖️' : '💎'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: PREFERENCES */}
      {currentStep === 5 && (
        <div className="flex flex-col gap-5 text-xs font-semibold animate-slide-in">
          <h3 className="text-white text-sm font-black uppercase tracking-wider">Accommodations & Activities</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Accommodation Type</label>
              <select
                value={accommodation}
                onChange={(e) => setAccommodation(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
              >
                <option value="Hotel">Hotel</option>
                <option value="Hostel">Hostel</option>
                <option value="Luxury Resort">Luxury Resort</option>
                <option value="Apartment / AirBnb">Apartment / AirBnb</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Food Preference</label>
              <select
                value={food}
                onChange={(e) => setFood(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
              >
                <option value="No Preference">No Preference</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Halal">Halal</option>
                <option value="Gluten-Free">Gluten-Free</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Preferred Transit</label>
              <select
                value={transport}
                onChange={(e) => setTransport(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
              >
                <option value="Public Transit">Public Transit</option>
                <option value="Rental Car">Rental Car</option>
                <option value="Taxi / Uber">Taxi / Uber</option>
                <option value="Walking">Walking</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <span className="text-slate-300 font-bold">Theme & Activities (Select multiple)</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {activityOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleTag(opt)}
                  className={`py-3 px-4 rounded-xl border text-center transition-all ${
                    selectedTags.includes(opt) 
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 border-transparent text-white' 
                      : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 6: GENERATE */}
      {currentStep === 6 && (
        <div className="flex flex-col gap-6 text-center items-center justify-center p-8 text-xs font-semibold animate-slide-in">
          <div className="w-16 h-16 bg-gradient-to-tr from-violet-600 to-cyan-500 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-violet-500/25 mb-4 animate-bounce">
            <Sparkles className="w-7 h-7" />
          </div>
          
          <div>
            <h3 className="text-white text-lg font-black uppercase tracking-wider mb-2">Ready to construct your plan?</h3>
            <p className="text-slate-400 text-xs font-semibold leading-relaxed max-w-sm">
              Our AI engine will process the selected options (Lodging, dietary needs, coordinates) and craft the ultimate optimized day-by-day travel map for {destination}.
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            className="px-8 py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-xl shadow-violet-500/30 active:scale-95 transition-all text-xs flex items-center gap-2 mt-4"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>✨ Generate AI Travel Plan</span>
          </button>
        </div>
      )}

      {/* Wizard Footer Controls */}
      <div className="flex justify-between items-center border-t border-white/5 pt-6 mt-8">
        <button
          type="button"
          disabled={currentStep === 1}
          onClick={() => setCurrentStep(currentStep - 1)}
          className="px-5 py-2.5 bg-white/5 hover:bg-white/10 disabled:opacity-30 rounded-xl text-slate-300 font-bold border border-white/10 transition-all text-xs"
        >
          Back
        </button>

        {currentStep < 6 ? (
          <button
            type="button"
            onClick={() => setCurrentStep(currentStep + 1)}
            className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-violet-500/10 active:scale-95 transition-all text-xs"
          >
            Continue
          </button>
        ) : null}
      </div>

    </div>
  );
}
