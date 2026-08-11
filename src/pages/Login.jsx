import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Plane, Mail, Lock, User, ArrowRight, Sparkles, Globe, Smile } from 'lucide-react';

export default function Login() {
  const { login, signUp, loginGoogle } = useAuth();
  const navigate = useNavigate();

  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Details collection states
  const [isCollectingDetails, setIsCollectingDetails] = useState(false);
  const [firstName, setFirstName] = useState('Akshata');
  const [lastName, setLastName] = useState('C P');
  const [gender, setGender] = useState('Female');
  const [country, setCountry] = useState('India');
  const [budgetTier, setBudgetTier] = useState('Moderate');
  const [activities, setActivities] = useState(['Nature', 'Culture']);

  const activityOptions = ['Adventure', 'Culture', 'Nature', 'Shopping', 'Relaxation', 'Nightlife'];

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all credentials.');
      return;
    }
    setError('');

    if (isSignUpMode) {
      // Trigger details collection for new account signup
      setIsCollectingDetails(true);
    } else {
      // Log in directly with preseeded mock profile
      login(email, password, { name: 'Akshata C P' });
      navigate('/');
    }
  };

  const handleGoogleClick = () => {
    setError('');
    // Google sign up also requires initializing preferences
    setIsCollectingDetails(true);
  };

  const handleFinalLaunch = (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !country) {
      alert('Please fill in all profile details.');
      return;
    }

    const details = {
      firstName,
      lastName,
      gender,
      country,
      budget: budgetTier,
      activities,
      email: email || 'akshataap124@gmail.com'
    };

    if (isSignUpMode) {
      signUp(email, password, details);
    } else {
      loginGoogle(details);
    }

    setIsCollectingDetails(false);
    navigate('/');
  };

  const toggleActivity = (act) => {
    setActivities(prev => 
      prev.includes(act) ? prev.filter(a => a !== act) : [...prev, act]
    );
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-slate-950 overflow-hidden">
      
      {/* Background Cover */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 blur-sm scale-105"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&auto=format&fit=crop&q=80')` }}
      />
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-violet-600/10 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-cyan-600/10 blur-[100px]" />

      {/* 1. Normal Login Form */}
      {!isCollectingDetails ? (
        <div className="relative w-full max-w-md bg-slate-900/80 border border-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl flex flex-col gap-6 animate-scale-in">
          
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-gradient-to-tr from-violet-600 to-cyan-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-violet-500/20 mb-3">
              <Plane className="w-6 h-6 -rotate-45" />
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">Destify AI</h2>
            <p className="text-cyan-400 font-extrabold uppercase text-[10px] tracking-wider mt-1">
              ✨ Plan smarter. Travel better.
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/25 p-3.5 rounded-2xl text-xs font-semibold text-red-400 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleInitialSubmit} className="flex flex-col gap-4 text-xs font-semibold">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Email Address</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center text-slate-500">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-950/60 border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-all font-semibold"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-slate-300 font-bold">Password</label>
                {!isSignUpMode && (
                  <button 
                    type="button" 
                    onClick={() => alert("Simulated password reset instructions sent to your email.")}
                    className="text-[10px] text-cyan-400 hover:underline font-bold"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center text-slate-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-950/60 border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-all font-semibold"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-xl shadow-violet-500/20 active:scale-95 transition-all flex items-center justify-center gap-1.5 mt-2"
            >
              <span>{isSignUpMode ? 'Continue to Preferences' : 'Log In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="flex items-center gap-3">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">or continue with</span>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <button
            type="button"
            onClick={handleGoogleClick}
            className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center gap-2.5 text-xs font-bold text-slate-200 transition-all"
          >
            {/* Simulated Google Icon */}
            <svg className="w-4.5 h-4.5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <p className="text-center text-[11px] font-semibold text-slate-400">
            {isSignUpMode ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button 
              type="button" 
              onClick={() => setIsSignUpMode(!isSignUpMode)}
              className="text-cyan-400 hover:underline font-bold"
            >
              {isSignUpMode ? 'Log In' : 'Sign Up'}
            </button>
          </p>

        </div>
      ) : (
        /* 2. Details Collection Form (Requirement #1) */
        <div className="relative w-full max-w-lg bg-slate-900 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-5 animate-scale-in max-h-[90vh] overflow-y-auto">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <Sparkles className="w-5 h-5 text-violet-400 animate-pulse" />
            <div>
              <h3 className="text-white text-base font-black tracking-tight">Complete Travel Profile</h3>
              <p className="text-slate-400 text-[10px] font-semibold mt-0.5">Please provide your primary details for AI personalization</p>
            </div>
          </div>

          <form onSubmit={handleFinalLaunch} className="flex flex-col gap-4 text-xs font-semibold text-left">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">First Name</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center text-slate-500">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-950/60 border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-all font-semibold"
                    placeholder="First Name"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">Last Name</label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-950/60 border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-all font-semibold"
                  placeholder="Last Name"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-violet-500"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-slate-300 font-bold">Country of Origin</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center text-slate-500">
                    <Globe className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-950/60 border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-all font-semibold"
                    placeholder="e.g. India"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Primary Budget Tier</label>
              <div className="flex gap-2">
                {['Budget-Friendly', 'Moderate', 'Luxury'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setBudgetTier(t)}
                    className={`flex-1 py-2 rounded-xl border text-[11px] font-bold transition-all ${
                      budgetTier === t 
                        ? 'bg-violet-600/20 border-violet-500 text-white' 
                        : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-slate-300 font-bold">Interests & Travel Themes</span>
              <div className="grid grid-cols-3 gap-2">
                {activityOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleActivity(opt)}
                    className={`py-2 px-3 rounded-xl border text-center transition-all ${
                      activities.includes(opt) 
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 border-transparent text-white font-extrabold' 
                        : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 font-semibold'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 border-t border-white/5 pt-4 mt-1">
              <button
                type="button"
                onClick={() => setIsCollectingDetails(false)}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-slate-300 font-bold"
              >
                Back
              </button>
              
              <button
                type="submit"
                className="flex-1 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-xl shadow-violet-500/25 flex items-center justify-center gap-1.5"
              >
                <span>Launch Destify</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
