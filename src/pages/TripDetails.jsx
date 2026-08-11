import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { generateItinerary } from '../services/aiEngine';
import ItineraryTimeline from '../components/ItineraryTimeline';
import HotelCard from '../components/HotelCard';
import MapSection from '../components/MapSection';
import Modal from '../components/Modal';
import { 
  Calendar, DollarSign, Users, ShieldAlert, Map, FileText, ArrowLeft, Hotel, Compass, Utensils, Car, Info,
  Download, Share2, Smartphone, HardDrive, Mail, Copy, CreditCard, CheckCircle, Bookmark
} from 'lucide-react';

export default function TripDetails() {
  const { tripId } = useParams();
  const { trips, saveTrip, uploadDocument } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('itinerary');
  const [trip, setTrip] = useState(null);

  // Modals state
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [mapTitle, setMapTitle] = useState('Map Navigation');
  const [mapQuery, setMapQuery] = useState('');
  const [mapPoints, setMapPoints] = useState([]);

  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardName, setCardName] = useState('Akshata C P');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [upiId, setUpiId] = useState('akshataap124@okaxis');
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);

  useEffect(() => {
    const matched = trips.find(t => t.id === tripId);
    if (matched) {
      if (!matched.itineraryData) {
        matched.itineraryData = generateItinerary({
          destination: matched.destination,
          days: matched.days,
          budgetTier: matched.budgetTier,
          companionType: matched.companionType,
          food: matched.preferences?.food || 'No Preference',
          transport: matched.preferences?.transport || 'Public Transit',
          activities: matched.preferences?.activities || ['Nature', 'Culture']
        });
      }
      setTrip(matched);
    }
  }, [tripId, trips]);

  if (!trip) {
    return (
      <div className="max-w-md mx-auto text-center p-8 bg-slate-900 border border-white/10 rounded-3xl mt-12 text-slate-400 font-semibold text-xs flex flex-col items-center gap-3">
        <Info className="w-10 h-10 text-violet-400" />
        <h3>Itinerary Not Found</h3>
        <button onClick={() => navigate('/my-trips')} className="px-5 py-2 bg-white/5 rounded-xl border border-white/10 mt-2">
          Back to Trips
        </button>
      </div>
    );
  }

  const itinerary = trip.itineraryData;
  const { metadata, selectedHotel, places, days, preferences } = itinerary;

  // Build map points
  const mapPointsList = [
    { name: `${selectedHotel.name} (Hotel)`, type: 'Hotel', coordinates: '59.9127° N, 10.7460° E', desc: selectedHotel.address },
    ...places.map(p => ({ name: p.name, type: 'Attraction', coordinates: '59.9270° N, 10.7015° E', desc: p.desc }))
  ];

  const handleOpenMapPoint = (title, query) => {
    setMapTitle(`Route: ${title}`);
    setMapQuery(query);
    setMapPoints([
      { name: title, type: 'Coordinate Destination', coordinates: '59.9127° N, 10.7460° E', desc: query }
    ]);
    setIsMapOpen(true);
  };

  const handleDownloadItinerary = () => {
    let content = `==================================================\n`;
    content += `DESTIFY AI TRAVEL ITINERARY: ${metadata.destination.toUpperCase()}\n`;
    content += `==================================================\n`;
    content += `Duration: ${metadata.days} Days\n`;
    content += `Dates: ${trip.dates}\n`;
    content += `Budget Level: ${metadata.budgetTier}\n`;
    content += `Travelers: ${metadata.companionType}\n\n`;
    content += `Hotel Lodging: ${selectedHotel.name}\n`;
    content += `Address: ${selectedHotel.address}\n\n`;

    days.forEach(day => {
      content += `--------------------------------------------------\n`;
      content += `${day.title} (Est. Cost: $${day.estimatedDayCost})\n`;
      content += `--------------------------------------------------\n`;
      day.activities.forEach(act => {
        content += `[${act.time}] ${act.name} (${act.category})\n`;
        content += `- Description: ${act.desc}\n`;
        content += `- Duration: ${act.duration} | Cost: $${act.cost}\n`;
        content += `- Travel Time: ${act.travelTime} | Distance: ${act.distance}\n`;
        if (act.insiderTip) {
          content += `- Insider Tip: ${act.insiderTip}\n`;
        }
        content += `\n`;
      });
    });

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Itinerary_${metadata.destination.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleShareApp = (app) => {
    alert(`Sharing this trip itinerary to ${app}.`);
    setIsShareModalOpen(false);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Copy: Shared link saved to clipboard!');
  };

  const handleBookSubmit = (e) => {
    e.preventDefault();
    setIsBookingSuccess(true);
    
    // Sync reservation voucher to documents vault
    uploadDocument(
      `Hotel Booking confirmation - ${selectedHotel.name}`,
      `Accommodation Voucher`,
      metadata.destination
    );

    setTimeout(() => {
      setIsBookingSuccess(false);
      setIsBookModalOpen(false);
      alert('Lodging payment verified successfully! Booking receipt synced to Travel Documents.');
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8 animate-fade-in text-xs font-semibold select-none">
      
      {/* Back to Board */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <button 
          onClick={() => navigate('/my-trips')}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 rounded-xl font-bold transition-all flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Trips</span>
        </button>

        {/* Quick Route Buttons */}
        <div className="flex flex-wrap gap-2">
          <Link 
            to={`/alternative/${trip.id}`}
            className="px-3.5 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/25 rounded-xl transition-all flex items-center gap-1.5"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Alternative Plan</span>
          </Link>

          <button
            onClick={handleDownloadItinerary}
            className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 rounded-xl transition-all flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>

          <button
            onClick={() => setIsShareModalOpen(true)}
            className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 rounded-xl transition-all flex items-center gap-1.5"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>

          <Link 
            to="/documents"
            className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 rounded-xl transition-all flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4" />
            <span>Documents</span>
          </Link>
        </div>
      </div>

      {/* Main Details Banner */}
      <div 
        className="relative h-60 rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col justify-end p-6 md:p-8"
        style={{ backgroundImage: `url('${metadata.image}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent"></div>
        
        <div className="relative z-10">
          <span className="px-3 py-1 bg-cyan-600 border border-cyan-500 rounded-full text-[9px] font-black uppercase text-white tracking-wider">
            {trip.status} Trip
          </span>
          <h2 className="text-white text-2xl md:text-3xl font-black tracking-tight mt-2.5">
            {metadata.destination}
          </h2>
          <div className="flex flex-wrap items-center gap-4 text-slate-300 mt-2 font-bold text-[11px]">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>{metadata.days} Days ({trip.dates})</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4 text-pink-400" />
              <span>{metadata.companionType}</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>Cost Est. ${itinerary.summary.totalCost}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Selectors */}
      <div className="flex border-b border-white/10 overflow-x-auto gap-2.5 pb-2 font-bold">
        {[
          { id: 'itinerary', name: 'Itinerary Plan', icon: <Calendar className="w-4 h-4" /> },
          { id: 'hotel', name: 'Hotel Lodging', icon: <Hotel className="w-4 h-4" /> },
          { id: 'attractions', name: 'Places to Visit', icon: <Compass className="w-4 h-4" /> },
          { id: 'restaurants', name: 'Dining', icon: <Utensils className="w-4 h-4" /> },
          { id: 'transportation', name: 'Transit', icon: <Car className="w-4 h-4" /> },
          { id: 'map', name: 'Route Map', icon: <Map className="w-4 h-4" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4.5 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md'
                : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {tab.icon}
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="mt-2 min-h-[350px]">
        {activeTab === 'itinerary' && (
          <div className="animate-slide-in">
            <ItineraryTimeline 
              days={days} 
              onOpenMap={handleOpenMapPoint} 
            />
          </div>
        )}

        {activeTab === 'hotel' && (
          <div className="flex flex-col gap-6 max-w-3xl animate-slide-in">
            <h3 className="text-white text-base font-black tracking-tight">🏨 Hotel Lodging</h3>
            <HotelCard 
              hotel={selectedHotel} 
              onOpenMap={handleOpenMapPoint} 
              onBook={() => setIsBookModalOpen(true)} 
            />
          </div>
        )}

        {activeTab === 'attractions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-in">
            {places.map((place) => (
              <div key={place.id} className="bg-slate-900/60 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between">
                <div className="h-40 relative">
                  <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-slate-950/80 text-[10px] text-yellow-400 font-bold rounded-full">⭐ {place.rating}</span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h4 className="text-white font-extrabold text-sm">{place.name}</h4>
                    <p className="text-slate-400 text-[11px] leading-relaxed font-semibold mt-1">{place.desc}</p>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-500 border-t border-white/5 pt-3">
                    <span>Ticket: <strong className="text-white">{place.ticketPrice}</strong></span>
                    <span>Proximity: <strong className="text-cyan-400">{place.distance}</strong></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'restaurants' && (
          <div className="flex flex-col gap-4 animate-slide-in max-w-xl">
            <h3 className="text-white text-base font-black tracking-tight">🍴 Recommended Restaurants</h3>
            <p className="text-slate-400 text-xs font-semibold -mt-2">Selected matching dietary preference: <span className="text-white font-black">{preferences.food}</span></p>
            
            <div className="flex flex-col gap-3.5">
              {[
                { name: 'Green Garden Bistro', rating: '4.6', type: 'Local Culinary Specialties', desc: 'Fresh ingredients harvested locally, offering curated courses.' },
                { name: 'The Local Fork Room', rating: '4.4', type: 'Waterfront Sunset Dining', desc: 'Traditional comfort food, popular local desserts and beers.' }
              ].map((rest, idx) => (
                <div key={idx} className="bg-slate-900/60 border border-white/10 p-4 rounded-2xl flex justify-between items-center gap-4">
                  <div>
                    <h4 className="text-white font-black text-sm">{rest.name}</h4>
                    <p className="text-[10px] text-cyan-400 font-bold mt-0.5">{rest.type}</p>
                    <p className="text-slate-400 text-[10px] mt-1 font-semibold leading-relaxed">{rest.desc}</p>
                  </div>
                  <span className="text-yellow-400 font-bold shrink-0">⭐ {rest.rating}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'transportation' && (
          <div className="flex flex-col gap-4 animate-slide-in max-w-xl">
            <h3 className="text-white text-base font-black tracking-tight">🚗 Recommended Transportation</h3>
            <p className="text-slate-400 text-xs font-semibold -mt-2">Preferred transit style: <span className="text-white font-black">{preferences.transport}</span></p>
            
            <div className="bg-slate-900/60 border border-white/10 p-5 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-violet-600/10 rounded-2xl border border-violet-500/20 text-violet-400">
                <Car className="w-6 h-6 animate-pulse" />
              </div>
              <div className="leading-relaxed">
                <h4 className="text-white font-extrabold text-sm uppercase">{preferences.transport} System</h4>
                <p className="text-slate-400 text-[11px] font-semibold mt-1">
                  AI recommends using local public transit or walking routes. The transit lines are highly synced with coordinates of attractions, saving up to 50% carbon footprints and 30% cab fares.
                </p>
                <div className="mt-3.5 flex gap-2">
                  <button onClick={() => alert("Local transit pass booked! Receipt synced.")} className="px-4 py-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-xl text-[10px]">
                    Buy Transit Pass
                  </button>
                  <button onClick={() => alert("Showing nearby bus/metro routes...")} className="px-4 py-1.5 bg-white/5 border border-white/10 text-slate-300 font-bold rounded-xl text-[10px]">
                    Transit Schedule
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'map' && (
          <div className="animate-slide-in">
            <MapSection 
              title={`Navigation: ${metadata.destination}`}
              points={mapPointsList}
            />
          </div>
        )}
      </div>

      {/* Map modal portal */}
      <Modal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        title={mapTitle}
      >
        <MapSection 
          title={mapTitle}
          query={mapQuery}
          points={mapPoints}
        />
      </Modal>

      {/* Share Modal */}
      <Modal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title="Share Your AI Trip Plans"
      >
        <div className="flex flex-col gap-5 text-center text-xs font-semibold">
          <p className="text-slate-400 leading-relaxed font-semibold">
            Choose a secure platform to sync and share your generated itinerary package.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <button
              onClick={() => handleShareApp('WhatsApp')}
              className="p-4 bg-slate-950/60 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/10 rounded-2xl flex flex-col items-center gap-2 text-slate-300 hover:text-white transition-all"
            >
              <Smartphone className="w-6 h-6 text-emerald-400" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={() => handleShareApp('Google Drive')}
              className="p-4 bg-slate-950/60 border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-950/10 rounded-2xl flex flex-col items-center gap-2 text-slate-300 hover:text-white transition-all"
            >
              <HardDrive className="w-6 h-6 text-cyan-400" />
              <span>Google Drive</span>
            </button>

            <button
              onClick={() => handleShareApp('Email')}
              className="p-4 bg-slate-950/60 border border-white/10 hover:border-violet-500/50 hover:bg-violet-950/10 rounded-2xl flex flex-col items-center gap-2 text-slate-300 hover:text-white transition-all"
            >
              <Mail className="w-6 h-6 text-violet-400" />
              <span>Email</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="p-4 bg-slate-950/60 border border-white/10 hover:border-pink-500/50 hover:bg-pink-950/10 rounded-2xl flex flex-col items-center gap-2 text-slate-300 hover:text-white transition-all"
            >
              <Copy className="w-6 h-6 text-pink-400" />
              <span>Copy Link</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* Book Lodging Modal */}
      <Modal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        title={`Checkout: Secure Hotel Booking`}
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
          <form onSubmit={handleBookSubmit} className="flex flex-col gap-4 text-xs font-semibold text-left">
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
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-slate-500">
                      <CreditCard className="w-4.5 h-4.5 text-violet-400" />
                    </span>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white font-semibold focus:outline-none"
                      placeholder="4111 2222 3333 4444"
                    />
                  </div>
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
              <span>Confirm & Pay ${selectedHotel.pricePerNight * metadata.days}</span>
            </button>
          </form>
        )}
      </Modal>

    </div>
  );
}
