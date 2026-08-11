import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Pre-seeded User State (starts as null to force login page on first load)
  const [user, setUser] = useState(() => {
    // Check if we already have a session, otherwise default to null to show Login page
    const savedUser = localStorage.getItem('destify_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Sync user state to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('destify_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('destify_user');
    }
  }, [user]);

  // Pre-seeded Trips
  const [trips, setTrips] = useState([
    {
      id: 'trip_1',
      destination: 'Norway (Oslo)',
      dates: '2026-08-15 to 2026-08-17',
      days: 3,
      budgetTier: 'Moderate',
      companionType: 'Solo Adventure',
      totalCostEst: 725,
      status: 'Upcoming',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80',
      preferences: { accommodation: 'Hotel', food: 'No Preference', transport: 'Public Transit', activities: ['Nature', 'Culture'] }
    },
    {
      id: 'trip_2',
      destination: 'Japan (Tokyo)',
      dates: '2026-04-10 to 2026-04-15',
      days: 5,
      budgetTier: 'Luxury',
      companionType: 'Romantic Getaway',
      totalCostEst: 2850,
      status: 'Completed',
      image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&auto=format&fit=crop&q=80',
      preferences: { accommodation: 'Luxury Resort', food: 'No Preference', transport: 'Bullet Train', activities: ['Culture', 'Shopping', 'Nightlife'] }
    },
    {
      id: 'trip_3',
      destination: 'France (Paris)',
      dates: '2026-09-20 to 2026-09-23',
      days: 3,
      budgetTier: 'Budget-Friendly',
      companionType: 'Family Fun',
      totalCostEst: 590,
      status: 'Saved',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=80',
      preferences: { accommodation: 'Hostel', food: 'No Preference', transport: 'Walking', activities: ['Culture', 'Nature', 'Relaxation'] }
    }
  ]);

  // Pre-seeded Documents
  const [documents, setDocuments] = useState([
    {
      id: 'doc_flt_101',
      title: 'Flight Ticket - SAS Airlines SK804',
      type: 'Flight Ticket',
      destination: 'Oslo (OSL)',
      date: '2026-08-15',
      status: 'Verified & Synced',
      icon: '✈️',
      size: '2.4 MB'
    },
    {
      id: 'doc_htl_202',
      title: 'Hotel Voucher - Scandic Oslo City',
      type: 'Accommodation Voucher',
      destination: 'Oslo, Norway',
      date: '2026-08-15 to 2026-08-17',
      status: 'Confirmed',
      icon: '🏨',
      size: '1.1 MB'
    },
    {
      id: 'doc_ins_303',
      title: 'Global Travel Health Insurance Policy',
      type: 'Insurance Policy',
      destination: 'Worldwide / Schengen',
      date: 'Valid through 2026-09-01',
      status: 'Active Coverage',
      icon: '🛡️',
      size: '4.8 MB'
    }
  ]);

  // Pre-seeded Notifications
  const [notifications, setNotifications] = useState([
    {
      id: 'notif_1',
      type: 'flight',
      title: 'Flight Status Update',
      message: 'Your flight SAS SK804 to Oslo is on schedule. Boarding starts at Gate 18B.',
      timestamp: '10 minutes ago',
      unread: true
    },
    {
      id: 'notif_2',
      type: 'weather',
      title: 'Weather Warning: Oslo',
      message: 'Rain shower forecasts in Oslo on Aug 16. AI has updated alternative indoor contingency tours.',
      timestamp: '2 hours ago',
      unread: true
    },
    {
      id: 'notif_3',
      type: 'reminder',
      title: 'Hotel Check-in Reminder',
      message: 'Scandic Oslo City check-in begins at 02:00 PM on Aug 15. Directions added to route planner.',
      timestamp: '1 day ago',
      unread: false
    }
  ]);

  // Active generated/viewed itinerary
  const [activeItinerary, setActiveItinerary] = useState(null);

  // Authentication Mock
  const login = (email, password, profileDetails = {}) => {
    setUser({
      name: profileDetails.name || 'Akshata C P',
      email: email,
      authMethod: 'Email/Password',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      isAuthenticated: true,
      gender: profileDetails.gender || 'Female',
      country: profileDetails.country || 'India',
      preferences: {
        destinations: profileDetails.country || 'Norway',
        budget: profileDetails.budget || 'Moderate',
        accommodation: 'Hotel',
        food: 'No Preference',
        transport: 'Public Transit',
        activities: profileDetails.activities || ['Nature', 'Culture']
      }
    });
    setIsAuthModalOpen(false);
  };

  const signUp = (email, password, profileDetails) => {
    setUser({
      name: `${profileDetails.firstName} ${profileDetails.lastName}`,
      email: email,
      authMethod: 'Email/Password',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      isAuthenticated: true,
      gender: profileDetails.gender,
      country: profileDetails.country,
      preferences: {
        destinations: profileDetails.country,
        budget: profileDetails.budget || 'Moderate',
        accommodation: 'Hotel',
        food: 'No Preference',
        transport: 'Public Transit',
        activities: profileDetails.activities || ['Culture']
      }
    });
    setIsAuthModalOpen(false);
  };

  const loginGoogle = (profileDetails) => {
    setUser({
      name: `${profileDetails.firstName} ${profileDetails.lastName}`,
      email: profileDetails.email || 'akshataap124@gmail.com',
      authMethod: 'Google OAuth 2.0',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      isAuthenticated: true,
      gender: profileDetails.gender,
      country: profileDetails.country,
      preferences: {
        destinations: 'Norway, Japan, France',
        budget: profileDetails.budget || 'Moderate',
        accommodation: 'Hotel',
        food: 'Vegetarian',
        transport: 'Public Transit',
        activities: profileDetails.activities || ['Nature', 'Culture', 'Shopping']
      }
    });
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('destify_user');
  };

  const updateProfile = (updatedUser) => {
    setUser(prev => {
      const nextUser = { ...prev, ...updatedUser };
      localStorage.setItem('destify_user', JSON.stringify(nextUser));
      return nextUser;
    });
  };

  // Trips CRUD Simulator
  const saveTrip = (newItinerary) => {
    const isNew = !trips.some(t => t.id === newItinerary.id);
    if (isNew) {
      const tripObj = {
        id: newItinerary.id || `trip_${Date.now()}`,
        destination: newItinerary.metadata.destination,
        dates: newItinerary.metadata.dates || '2026-08-15 to 2026-08-17',
        days: newItinerary.metadata.days,
        budgetTier: newItinerary.metadata.budgetTier,
        companionType: newItinerary.metadata.companionType,
        totalCostEst: newItinerary.summary.totalCost,
        status: 'Upcoming',
        image: newItinerary.metadata.image || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80',
        preferences: newItinerary.preferences || { accommodation: 'Hotel', food: 'No Preference', transport: 'Public Transit', activities: ['Culture'] },
        itineraryData: newItinerary // Save full itinerary structure
      };
      setTrips(prev => [tripObj, ...prev]);
    } else {
      setTrips(prev => prev.map(t => t.id === newItinerary.id ? {
        ...t,
        totalCostEst: newItinerary.summary.totalCost,
        itineraryData: newItinerary
      } : t));
    }
  };

  const deleteTrip = (tripId) => {
    setTrips(prev => prev.filter(t => t.id !== tripId));
  };

  const duplicateTrip = (tripId) => {
    const tripToCopy = trips.find(t => t.id === tripId);
    if (tripToCopy) {
      const copy = {
        ...tripToCopy,
        id: `trip_${Date.now()}`,
        destination: `${tripToCopy.destination} (Copy)`,
        status: 'Saved'
      };
      setTrips(prev => [copy, ...prev]);
    }
  };

  const updateTripStatus = (tripId, status) => {
    setTrips(prev => prev.map(t => t.id === tripId ? { ...t, status } : t));
  };

  // Documents CRUD Simulator
  const uploadDocument = (docTitle, docType, dest) => {
    const newDoc = {
      id: `doc_${Date.now()}`,
      title: docTitle,
      type: docType,
      destination: dest || 'General',
      date: new Date().toISOString().split('T')[0],
      status: 'Uploaded',
      icon: docType.includes('Flight') ? '✈️' : docType.includes('Hotel') ? '🏨' : docType.includes('Insurance') ? '🛡️' : '📄',
      size: '1.2 MB'
    };
    setDocuments(prev => [newDoc, ...prev]);
  };

  const deleteDocument = (docId) => {
    setDocuments(prev => prev.filter(d => d.id !== docId));
  };

  // Notifications
  const markNotificationAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthModalOpen,
      setIsAuthModalOpen,
      login,
      signUp,
      loginGoogle,
      logout,
      updateProfile,
      trips,
      saveTrip,
      deleteTrip,
      duplicateTrip,
      updateTripStatus,
      documents,
      uploadDocument,
      deleteDocument,
      notifications,
      markNotificationAsRead,
      clearAllNotifications,
      activeItinerary,
      setActiveItinerary
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
