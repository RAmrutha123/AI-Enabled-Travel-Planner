import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ItineraryTimeline from '../components/ItineraryTimeline';
import HotelCard from '../components/HotelCard';
import MapSection from '../components/MapSection';
import Modal from '../components/Modal';
import { 
  Sparkles, Calendar, DollarSign, Users, Bookmark, Download, Share2, Map, ArrowLeft, AlertCircle, 
  X, CheckCircle, Smartphone, HardDrive, Mail, Copy, CreditCard
} from 'lucide-react';

export default function Itinerary() {
  const { activeItinerary, saveTrip, uploadDocument } = useAuth();
  const navigate = useNavigate();

  // Modals state
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [mapTitle, setMapTitle] = useState('Trip Routes Map');
  const [mapQuery, setMapQuery] = useState('');
  const [mapPoints, setMapPoints] = useState([]);

  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardName, setCardName] = useState('Akshata C P');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [upiId, setUpiId] = useState('akshataap124@okaxis');
  const [isBookingSuccess, setIsBookingSuccess] = useState(false);

  if (!activeItinerary) {
    return (
      <div className="max-w-md mx-auto text-center p-8 bg-slate-900 border border-white/10 rounded-3xl mt-12 flex flex-col items-center gap-4">
        <AlertCircle className="w-10 h-10 text-amber-400" />
        <h3 className="text-white text-base font-black">No Active Itinerary</h3>
        <p className="text-slate-400 text-xs font-semibold">Please plan a new trip using our AI engine first.</p>
        <button 
          onClick={() => navigate('/plan-trip')}
          className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg"
        >
          Go to Planner
        </button>
      </div>
    );
  }

  const { metadata, summary, selectedHotel, hotels, places, days, preferences } = activeItinerary;

  const handleSave = () => {
    saveTrip(activeItinerary);
    alert('This AI travel plan has been successfully saved to your My Trips board!');
    navigate('/my-trips');
  };

  // Requirement #4: Download Dynamic Itinerary text file
  const handleDownload = () => {
    let content = `==================================================\n`;
    content += `DESTIFY AI TRAVEL ITINERARY: ${metadata.destination.toUpperCase()}\n`;
    content += `==================================================\n`;
    content += `Duration: ${metadata.days} Days\n`;
    content += `Dates: ${metadata.dates}\n`;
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

  // Requirement #4: Share Itinerary Modal handles
  const handleShareOption = (app) => {
    alert(`Sharing itinerary to ${app} using encrypted payload link.`);
    setIsShareModalOpen(false);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Shared link copied to clipboard!');
  };

  // Requirement #4: Book hotel voucher generator
  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setIsBookingSuccess(true);
    
    // Simulate uploading confirmation voucher directly to Documents
    uploadDocument(
      `Hotel Booking confirmation - ${selectedHotel.name}`,
      `Accommodation Voucher`,
      metadata.destination
    );

    setTimeout(() => {
      setIsBookingSuccess(false);
      setIsBookModalOpen(false);
      alert('Checkout Complete! Your booking voucher has been successfully compiled and synced to the Travel Documents repository.');
    }, 2000);
  };

  const handleOpenMapPoint = (title, query) => {
    setMapTitle(`Route: ${title}`);
    setMapQuery(query);
    setMapPoints([
      { name: title, type: 'Destination Coordinate', coordinates: '59.9127° N, 10.7460° E', desc: query }
    ]);
    setIsMapOpen(true);
  };

  const handleOpenFullMap = () => {
    setMapTitle(`Full Coordinates Map: ${metadata.destination}`);
    const pts = [
      { name: `${selectedHotel.name} (Hotel)`, type: 'Hotel', coordinates: '59.9127° N, 10.7460° E', desc: selectedHotel.address },
      ...places.map(p => ({ name: p.name, type: 'Attraction', coordinates: '59.9270° N, 10.7015° E', desc: p.desc }))
    ];
    setMapPoints(pts);
    setIsMapOpen(true);
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8 animate-fade-in text-xs font-semibold select-none">
      
      {/* Back Button */}
      <div>
        <button 
          onClick={() => navigate('/plan-trip')}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 rounded-xl font-bold transition-all flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Adjust Settings</span>
        </button>
      </div>

      {/* Hero Banner details */}
      <div 
        className="relative h-64 rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col justify-end p-6 md:p-8 animate-fade-in"
        style={{ backgroundImage: `url('${metadata.image}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="px-3 py-1 bg-violet-600 border border-violet-500 rounded-full text-[9px] font-black uppercase text-white tracking-wider">
              ✨ Destify AI Generated
            </span>
            <h2 className="text-white text-2xl md:text-3xl font-black tracking-tight mt-2.5">
              Custom journey to {metadata.destination}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-slate-300 mt-2 font-bold text-[11px]">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>{metadata.days} Days ({metadata.dates})</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-pink-400" />
                <span>{metadata.companionType}</span>
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span>Budget: {metadata.budgetTier}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button 
              onClick={handleSave}
              className="px-4.5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl shadow-xl shadow-violet-500/20 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <Bookmark className="w-4 h-4" />
              <span>Save Trip</span>
            </button>
            
            <button 
              onClick={handleDownload}
              className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl transition-all flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>

            <button 
              onClick={() => setIsShareModalOpen(true)}
              className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl transition-all flex items-center gap-1.5"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      {/* AI Speed Benchmark Stat Panel */}
      <div className="bg-slate-900/80 border border-violet-500/30 p-4 rounded-2xl flex items-center gap-3.5 shadow-md">
        <div className="text-xl p-1 bg-violet-600/10 rounded-lg animate-pulse">⚡</div>
        <div className="leading-relaxed font-semibold">
          <span className="text-white font-extrabold block">AI Algorithm generated in {metadata.algorithmExecutionMs}ms</span>
          <span className="text-slate-400 text-[10px]">
            Traditional planning takes ~{metadata.manualPlanningMins} mins. AI saved you **{metadata.timeSavedPercent}% planning time**.
          </span>
        </div>
      </div>

      {/* Grid: Left Timeline, Right Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Timeline (Col Span 2) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <h3 className="text-white text-sm font-black tracking-wider uppercase">📅 Day-by-Day Timeline</h3>
            
            <button
              onClick={handleOpenFullMap}
              className="px-3.5 py-1.5 bg-cyan-600/20 text-cyan-300 border border-cyan-500/25 rounded-xl hover:bg-cyan-500/20 transition-all flex items-center gap-1"
            >
              <Map className="w-3.5 h-3.5" />
              <span>Show Full Map</span>
            </button>
          </div>

          <ItineraryTimeline 
            days={days}
            onOpenMap={handleOpenMapPoint}
          />
        </div>

        {/* Accommodation and details sidebar */}
        <div className="flex flex-col gap-6">
          {/* Hotel Recommendations */}
          <div className="flex flex-col gap-3">
            <h3 className="text-white text-sm font-black uppercase tracking-wider">🏨 Lodging Option</h3>
            <span className="text-[10px] text-slate-400 -mt-1 font-semibold block">Curated matching hotel room details</span>
            
            <HotelCard 
              hotel={selectedHotel}
              onOpenMap={handleOpenMapPoint}
              onBook={() => setIsBookModalOpen(true)}
            />
          </div>

          {/* Preferences Stats details */}
          <div className="bg-slate-900/60 border border-white/10 p-5 rounded-3xl flex flex-col gap-3">
            <h4 className="text-white text-xs font-black uppercase tracking-wider">AI Filter settings applied</h4>
            
            <div className="flex flex-col gap-2 border-t border-white/5 pt-3">
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>Food preference</span>
                <span className="text-white font-extrabold uppercase">{preferences.food}</span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>Transportation Mode</span>
                <span className="text-white font-extrabold uppercase">{preferences.transport}</span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400 text-right">
                <span>Interests</span>
                <span className="text-white font-extrabold uppercase truncate max-w-[150px]">{preferences.activities?.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>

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

      {/* Requirement #4: Share Itinerary Modal */}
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
              onClick={() => handleShareOption('WhatsApp')}
              className="p-4 bg-slate-950/60 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/10 rounded-2xl flex flex-col items-center gap-2 text-slate-300 hover:text-white transition-all"
            >
              <Smartphone className="w-6 h-6 text-emerald-400" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={() => handleShareOption('Google Drive')}
              className="p-4 bg-slate-950/60 border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-950/10 rounded-2xl flex flex-col items-center gap-2 text-slate-300 hover:text-white transition-all"
            >
              <HardDrive className="w-6 h-6 text-cyan-400" />
              <span>Google Drive</span>
            </button>

            <button
              onClick={() => handleShareOption('Email')}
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

      {/* Requirement #4: Book Lodging Modal */}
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
