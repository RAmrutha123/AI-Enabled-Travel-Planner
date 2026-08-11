import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

// Import newly created pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PlanTrip from './pages/PlanTrip';
import Itinerary from './pages/Itinerary';
import MyTrips from './pages/MyTrips';
import TripDetails from './pages/TripDetails';
import Recommendations from './pages/Recommendations';
import AlternativePlan from './pages/AlternativePlan';
import MapNavigation from './pages/MapNavigation';
import TravelDocuments from './pages/TravelDocuments';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';

// Protected Route Guard Wrapper
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (user === undefined) return null; // Wait for auth check
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black text-slate-100 flex flex-col font-sans selection:bg-violet-600 selection:text-white">
        
        {/* Render Nav only if authenticated */}
        {user && <Navbar />}
        
        {/* Layout container */}
        <div className="flex-1 w-full flex justify-center">
          <main className={user ? 'app-main-wrapper' : 'w-full'}>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/plan-trip" element={<ProtectedRoute><PlanTrip /></ProtectedRoute>} />
            <Route path="/itinerary" element={<ProtectedRoute><Itinerary /></ProtectedRoute>} />
            <Route path="/my-trips" element={<ProtectedRoute><MyTrips /></ProtectedRoute>} />
            <Route path="/trip/:tripId" element={<ProtectedRoute><TripDetails /></ProtectedRoute>} />
            <Route path="/recommendations" element={<ProtectedRoute><Recommendations /></ProtectedRoute>} />
            <Route path="/alternative/:tripId" element={<ProtectedRoute><AlternativePlan /></ProtectedRoute>} />
            <Route path="/map" element={<ProtectedRoute><MapNavigation /></ProtectedRoute>} />
            <Route path="/documents" element={<ProtectedRoute><TravelDocuments /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
        
        {/* Render Footer only if authenticated */}
        {user && (
          <footer className="py-6 border-t border-white/5 text-center text-[10px] text-slate-600 font-bold uppercase tracking-wider bg-black">
            © 2026 Destify AI Travel Planner. Plan Smarter. Travel Better.
          </footer>
        )}
      </div>
    </BrowserRouter>
  );
}
