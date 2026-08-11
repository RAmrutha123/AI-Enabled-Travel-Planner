import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { seedDestinations, seedHotels, seedPlaces } from '../services/dbSimulator';
import RecommendationCard from '../components/RecommendationCard';
import Modal from '../components/Modal';
import { Sparkles, Compass, Hotel, Landmark, Utensils, CreditCard, CheckCircle } from 'lucide-react';

export default function Recommendations() {
  const { user, uploadDocument } = useAuth();
  const navigate = useNavigate();

  // Booking states
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardName, setCardName] = useState('Akshata C P');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [upiId, setUpiId] = useState('akshataap124@okaxis');
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);

  const handleSelectDest = (dest) => {
    navigate('/plan-trip', { state: { prefilledDestination: dest.name } });
  };

  const handleBookHotelClick = (hotel) => {
    setSelectedHotel(hotel);
    setIsBookModalOpen(true);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setIsBookingSuccess(true);
    
    // Upload reservation voucher directly to documents
    uploadDocument(
      `Hotel Booking confirmation - ${selectedHotel.name}`,
      `Accommodation Voucher`,
      selectedHotel.destId.toUpperCase()
    );

    setTimeout(() => {
      setIsBookingSuccess(false);
      setIsBookModalOpen(false);
      alert(`Booking Confirmed! Checkout receipt for ${selectedHotel.name} synced to Travel Documents.`);
    }, 2000);
  };

  const handleSelectAttraction = (place) => {
    const destNames = { 'oslo': 'Oslo', 'tokyo': 'Tokyo', 'paris': 'Paris', 'bali': 'Bali' };
    const city = destNames[place.destId] || 'Oslo';
    navigate('/plan-trip', { state: { prefilledDestination: city } });
  };

  // Build recommendations list
  const recommendedDestinations = seedDestinations.map(d => ({
    ...d,
    reason: `Fits your interest in ${user?.preferences?.activities?.join(', ') || 'Culture'} with a ${user?.preferences?.budget || 'Moderate'} budget style.`
  }));

  const recommendedHotels = seedHotels.slice(0, 3).map(h => ({
    ...h,
    reason: `Fits your ${user?.preferences?.accommodation || 'Hotel'} lodgings style, within transit reach.`
  }));

  const recommendedPlaces = seedPlaces.slice(0, 3).map(p => ({
    ...p,
    reason: `Top attraction for your ${p.category || 'Sightseeing'} tag.`
  }));

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-10 animate-fade-in text-xs font-semibold select-none">
      
      {/* Title */}
      <div>
        <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-1.5">
          <Sparkles className="w-5 h-5 text-violet-400 animate-pulse" />
          <span>Smart AI Recommendations</span>
        </h2>
        <p className="text-slate-400 text-[11px] font-semibold mt-1">
          Personalized listings compiled based on your travel interests, budget, and historical trips
        </p>
      </div>

      {/* Recommended Destinations */}
      <div className="flex flex-col gap-4">
        <h3 className="text-white text-sm font-black uppercase tracking-wider flex items-center gap-2">
          <Compass className="w-5 h-5 text-cyan-400" />
          <span>Recommended Destinations</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {recommendedDestinations.map((dest) => (
            <RecommendationCard
              key={dest.id}
              item={dest}
              type="Destination"
              reason={dest.reason}
              onSelect={handleSelectDest}
            />
          ))}
        </div>
      </div>

      {/* Recommended Hotels & Attractions (2 columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Hotels Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-white text-sm font-black uppercase tracking-wider flex items-center gap-2">
            <Hotel className="w-5 h-5 text-violet-400" />
            <span>Top Hotel Matches</span>
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {recommendedHotels.map((hotel) => (
              <RecommendationCard
                key={hotel.id}
                item={hotel}
                type="Lodging Match"
                reason={hotel.reason}
                onSelect={() => handleBookHotelClick(hotel)}
              />
            ))}
          </div>
        </div>

        {/* Attractions Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-white text-sm font-black uppercase tracking-wider flex items-center gap-2">
            <Landmark className="w-5 h-5 text-pink-400" />
            <span>Recommended Sightseeing</span>
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {recommendedPlaces.map((place) => (
              <RecommendationCard
                key={place.id}
                item={place}
                type="Attraction Match"
                reason={place.reason}
                onSelect={() => handleSelectAttraction(place)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Food Section */}
      <div className="flex flex-col gap-4">
        <h3 className="text-white text-sm font-black uppercase tracking-wider flex items-center gap-2">
          <Utensils className="w-5 h-5 text-emerald-400" />
          <span>Dietary Matches: {user?.preferences?.food} Dining</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/40 border border-white/10 p-5 rounded-3xl">
          {[
            { name: 'Greens & Grains Bistro', rating: '4.8', address: 'Central Blvd 12, Oslo', desc: 'Focuses entirely on farm-to-table organic meals matching vegetarian styles.' },
            { name: 'Purely Plants Grill', rating: '4.6', address: 'Harbor Street 55, Tokyo', desc: 'Japanese traditional plant-based dishes with vegan alternatives.' }
          ].map((foodPlace, idx) => (
            <div key={idx} className="bg-slate-950/40 p-4 rounded-2xl border border-white/5 flex flex-col justify-between gap-3">
              <div>
                <h4 className="text-white text-sm font-black">{foodPlace.name}</h4>
                <p className="text-[10px] text-slate-400 mt-1 font-semibold">{foodPlace.address}</p>
                <p className="text-slate-500 text-[10px] leading-relaxed mt-2 font-semibold">{foodPlace.desc}</p>
              </div>
              <div className="flex justify-between items-center border-t border-white/5 pt-3 text-[10px] text-yellow-400 font-bold">
                <span>⭐ Rating: {foodPlace.rating}</span>
                <span className="text-slate-400 font-extrabold uppercase bg-white/5 px-2 py-0.5 rounded">Fits {user?.preferences?.food} Diet</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hotel checkout modal */}
      {selectedHotel && (
        <Modal
          isOpen={isBookModalOpen}
          onClose={() => setIsBookModalOpen(false)}
          title="Checkout: Secure Lodging Booking"
        >
          {isBookingSuccess ? (
            <div className="flex flex-col items-center justify-center p-8 text-center gap-3">
              <CheckCircle className="w-12 h-12 text-emerald-400 animate-bounce" />
              <h4 className="text-white text-base font-black">Booking & Payment Confirmed!</h4>
              <p className="text-slate-400 text-xs font-semibold max-w-xs leading-relaxed">
                Paid successfully via {paymentMethod === 'card' ? 'Credit/Debit Card' : paymentMethod === 'gpay' ? 'Google Pay (GPay)' : 'PhonePe'}. Voucher added to documents vault.
              </p>
            </div>
          ) : (
            <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4 text-xs font-semibold text-left">
              <div className="p-3 bg-white/5 rounded-2xl border border-white/5 flex justify-between items-center gap-4">
                <div>
                  <span className="text-slate-200 font-extrabold text-sm block">{selectedHotel.name}</span>
                  <span className="text-slate-500 block text-[10px] mt-0.5">{selectedHotel.address}</span>
                </div>
                <span className="text-cyan-400 font-black text-sm shrink-0">${selectedHotel.pricePerNight} / night</span>
              </div>

              {/* Payment Method Selector Tabs */}
              <div className="flex flex-col gap-2">
                <label className="text-slate-300 font-bold">Select Payment Option</label>
                <div className="flex gap-2">
                  {[
                    { id: 'card', name: '💳 Card' },
                    { id: 'gpay', name: '🌐 GPay' },
                    { id: 'phonepe', name: '📱 PhonePe' }
                  ].map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`flex-1 py-2 rounded-xl border text-[11px] font-bold transition-all ${
                        paymentMethod === pm.id 
                          ? 'bg-violet-600/20 border-violet-500 text-white' 
                          : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                      }`}
                    >
                      {pm.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Conditional fields based on selection */}
              {paymentMethod === 'card' ? (
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-300 font-bold">Credit Card Number</label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white font-semibold focus:outline-none"
                      placeholder="4111 2222 3333 4444"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-300 font-bold">Cardholder Name</label>
                    <input
                      type="text"
                      required
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white font-semibold focus:outline-none"
                      placeholder="Cardholder Name"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-1.5 animate-slide-in">
                  <label className="text-slate-300 font-bold">
                    Enter {paymentMethod === 'gpay' ? 'GPay' : 'PhonePe'} UPI ID
                  </label>
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white font-semibold focus:outline-none"
                    placeholder="username@okaxis"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-xl shadow-violet-500/25 mt-2 active:scale-95 transition-all text-xs flex items-center justify-center gap-1.5"
              >
                Confirm & Pay
              </button>
            </form>
          )}
        </Modal>
      )}

    </div>
  );
}
