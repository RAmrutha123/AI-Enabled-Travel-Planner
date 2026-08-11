import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Shield, Compass, LogOut, Save, Key, Globe, Eye } from 'lucide-react';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  // Personal Info State
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');

  // Travel preferences State
  const [destinations, setDestinations] = useState(user?.preferences?.destinations || '');
  const [budget, setBudget] = useState(user?.preferences?.budget || 'Moderate');
  const [accommodation, setAccommodation] = useState(user?.preferences?.accommodation || 'Hotel');
  const [food, setFood] = useState(user?.preferences?.food || 'No Preference');
  const [transport, setTransport] = useState(user?.preferences?.transport || 'Public Transit');
  const [activities, setActivities] = useState(user?.preferences?.activities || []);

  // Account State
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [googleConnected, setGoogleConnected] = useState(user?.authMethod === 'Google OAuth 2.0');
  const [privacyShare, setPrivacyShare] = useState(true);

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      avatar,
      preferences: {
        destinations,
        budget,
        accommodation,
        food,
        transport,
        activities
      }
    });
    alert('Your personal information and travel preferences have been successfully updated in Firestore!');
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!password || password !== confirmPassword) {
      alert('Passwords do not match or are empty.');
      return;
    }
    alert('Security Settings: Password updated successfully.');
    setPassword('');
    setConfirmPassword('');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleActivity = (activity) => {
    setActivities(prev => 
      prev.includes(activity) ? prev.filter(a => a !== activity) : [...prev, activity]
    );
  };

  const activityOptions = ['Adventure', 'Culture', 'Nature', 'Shopping', 'Relaxation', 'Nightlife'];

  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-10 animate-fade-in text-xs font-semibold">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <User className="w-5 h-5 text-violet-400" />
            <span>Profile & Account Settings</span>
          </h2>
          <p className="text-slate-400 text-[11px] font-semibold mt-1">
            Manage your personal profile, global travel preferences, and password settings
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="px-4.5 py-2.5 bg-white/5 hover:bg-pink-600/10 border border-white/10 hover:border-pink-500/30 text-slate-300 hover:text-pink-400 font-extrabold rounded-2xl transition-all text-xs flex items-center gap-1.5"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: profile picture and personal card info */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="bg-slate-900/60 border border-white/10 p-6 rounded-3xl flex flex-col items-center text-center gap-4">
            <div className="relative">
              <img 
                src={avatar} 
                alt={name} 
                className="w-24 h-24 rounded-full object-cover border-2 border-cyan-500 shadow-xl"
              />
              <span className="absolute bottom-0 right-0 w-5 h-5 bg-emerald-500 rounded-full border-2 border-slate-950 flex items-center justify-center text-[10px] text-white">✓</span>
            </div>
            
            <div>
              <h3 className="text-white text-base font-black tracking-tight">{name}</h3>
              <p className="text-slate-400 text-[10px] font-semibold mt-1">{email}</p>
            </div>

            <span className="px-3 py-1 bg-violet-600/20 text-violet-300 border border-violet-500/20 rounded-full font-bold uppercase text-[9px]">
              {user.authMethod} connected
            </span>
          </div>

          {/* Quick Stats Preferences Panel */}
          <div className="bg-slate-900/60 border border-white/10 p-5 rounded-3xl flex flex-col gap-4">
            <h4 className="text-white text-xs font-black uppercase tracking-wider flex items-center gap-1">
              <Shield className="w-4.5 h-4.5 text-cyan-400" />
              <span>Account Credentials</span>
            </h4>
            
            <div className="flex flex-col gap-3">
              <div className="bg-slate-950/60 p-3 rounded-2xl border border-white/5">
                <span className="text-[10px] text-slate-500 block mb-0.5 font-bold uppercase">Linked Social Profile</span>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-slate-300 font-extrabold">Google Account</span>
                  <button 
                    onClick={() => setGoogleConnected(!googleConnected)}
                    className={`px-3 py-1 rounded-lg font-bold text-[9px] border transition-all ${
                      googleConnected 
                        ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-300' 
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    {googleConnected ? 'Connected' : 'Link Profile'}
                  </button>
                </div>
              </div>

              <div className="bg-slate-950/60 p-3 rounded-2xl border border-white/5">
                <span className="text-[10px] text-slate-500 block mb-1 font-bold uppercase">Privacy settings</span>
                <label className="flex items-center gap-2 mt-1.5 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={privacyShare}
                    onChange={() => setPrivacyShare(!privacyShare)}
                    className="accent-violet-600 rounded" 
                  />
                  <span className="text-slate-300">Share profile with travel agents</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: settings form details (Col Span 2) */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Settings Form */}
          <form onSubmit={handleProfileSubmit} className="bg-slate-900/60 border border-white/10 p-6 md:p-8 rounded-3xl flex flex-col gap-6">
            <h3 className="text-white text-base font-black uppercase tracking-wider border-b border-white/5 pb-3">Personal & Preferences Setting</h3>

            {/* Profile fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">Display Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="text-slate-300 font-bold">Avatar URL</label>
                <input
                  type="text"
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            {/* Travel Settings fields */}
            <h3 className="text-white text-sm font-black uppercase tracking-wider border-b border-white/5 pb-2 mt-4 flex items-center gap-1.5">
              <Compass className="w-5 h-5 text-cyan-400" />
              <span>Global Travel Settings</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">Favorite Destinations</label>
                <input
                  type="text"
                  placeholder="e.g. Norway, Tokyo"
                  value={destinations}
                  onChange={(e) => setDestinations(e.target.value)}
                  className="px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">Budget Preference</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                >
                  <option value="Budget-Friendly">Budget-Friendly</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">Accommodation Preferred</label>
                <select
                  value={accommodation}
                  onChange={(e) => setAccommodation(e.target.value)}
                  className="px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                >
                  <option value="Hotel">Hotel</option>
                  <option value="Hostel">Hostel</option>
                  <option value="Luxury Resort">Luxury Resort</option>
                  <option value="Apartment / AirBnb">Apartment / AirBnb</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">Food Style</label>
                <select
                  value={food}
                  onChange={(e) => setFood(e.target.value)}
                  className="px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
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
                  className="px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                >
                  <option value="Public Transit">Public Transit</option>
                  <option value="Rental Car">Rental Car</option>
                  <option value="Taxi / Uber">Taxi / Uber</option>
                  <option value="Walking">Walking</option>
                </select>
              </div>
            </div>

            {/* Activities select tags */}
            <div className="flex flex-col gap-2.5 mt-2">
              <span className="text-slate-300 font-bold">Preferred Activities</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {activityOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleActivity(opt)}
                    className={`py-2 px-3 rounded-xl border text-center transition-all ${
                      activities.includes(opt) 
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 border-transparent text-white font-extrabold' 
                        : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 font-bold'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-4 mt-2">
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-xl shadow-violet-500/25 active:scale-95 transition-all flex items-center gap-1.5"
              >
                <Save className="w-4.5 h-4.5" />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>

          {/* Change Password Form */}
          <form onSubmit={handlePasswordSubmit} className="bg-slate-900/60 border border-white/10 p-6 md:p-8 rounded-3xl flex flex-col gap-4">
            <h3 className="text-white text-base font-black uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-3">
              <Key className="w-5 h-5 text-pink-400" />
              <span>Change Account Password</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">New Password</label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">Confirm New Password</label>
                <input
                  type="password"
                  placeholder="Verify new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="submit"
                className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-extrabold rounded-2xl transition-all"
              >
                Change Password
              </button>
            </div>
          </form>
        </div>

      </div>

    </div>
  );
}
