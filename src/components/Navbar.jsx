import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Plane, Compass, Map, FileText, Bell, User, LogOut, Menu, X, Landmark, Briefcase
} from 'lucide-react';

export default function Navbar() {
  const { user, logout, notifications, documents } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const unreadCount = notifications.filter(n => n.unread).length;
  const docCount = documents.length;

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    setIsOpen(false);
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar-custom-header">
      <div className="navbar-custom-container">
        
        {/* Left Section: Brand Logo */}
        <div className="flex justify-start items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-all duration-300">
              <Plane className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-cyan-400">
                Destify AI
              </h1>
              <p className="text-[10px] text-slate-400 -mt-1 font-medium tracking-wide">
                Smart Travel Planner
              </p>
            </div>
          </Link>
        </div>

        {/* Center Section: Desktop Navigation Links */}
        <div className="hidden lg:flex nav-center-container">
          <div className="nav-links">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `nav-link-item ${isActive ? 'active' : ''}`
              }
            >
              Dashboard
            </NavLink>
            <NavLink 
              to="/plan-trip" 
              className={({ isActive }) => 
                `nav-link-item ${isActive ? 'active' : ''}`
              }
            >
              Plan Trip
            </NavLink>
            <NavLink 
              to="/my-trips" 
              className={({ isActive }) => 
                `nav-link-item ${isActive ? 'active' : ''}`
              }
            >
              My Trips
            </NavLink>
            <NavLink 
              to="/recommendations" 
              className={({ isActive }) => 
                `nav-link-item ${isActive ? 'active' : ''}`
              }
            >
              Recommendations
            </NavLink>
            <NavLink 
              to="/map" 
              className={({ isActive }) => 
                `nav-link-item ${isActive ? 'active' : ''}`
              }
            >
              Map
            </NavLink>
            <NavLink 
              to="/documents" 
              className={({ isActive }) => 
                `nav-link-item relative ${isActive ? 'active' : ''}`
              }
            >
              Documents
              {docCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-cyan-500 text-[9px] text-white font-extrabold w-4 h-4 rounded-full flex items-center justify-center border border-slate-950">
                  {docCount}
                </span>
              )}
            </NavLink>
          </div>
        </div>

        {/* Right Section: Desktop Controls & Mobile Hamburger button */}
        <div className="flex justify-end items-center gap-3">
          
          {/* Desktop Controls (Avatar & Notification Badge) */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Notifications Trigger */}
            <Link to="/notifications" className="relative p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-300 hover:text-white transition-all">
              <Bell className="w-4.5 h-4.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-[9px] text-white font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-slate-950 shadow-lg shadow-pink-500/20">
                  {unreadCount}
                </span>
              )}
            </Link>

            {/* User Profile Badge */}
            <div className="relative">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 p-1.5 pr-4 rounded-full transition-all duration-300"
              >
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-7 h-7 rounded-full object-cover border border-cyan-500"
                />
                <span className="text-xs font-semibold text-slate-200">{user.name}</span>
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2.5 w-48 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-2 z-50">
                  <Link 
                    to="/profile" 
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                  >
                    <User className="w-4.5 h-4.5" />
                    My Profile
                  </Link>
                  <div className="h-px bg-white/10 my-1"></div>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-pink-400 hover:text-white hover:bg-pink-600/10 rounded-xl transition-all"
                  >
                    <LogOut className="w-4.5 h-4.5" />
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Hamburger menu items */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link to="/notifications" className="relative p-2 bg-white/5 border border-white/10 rounded-full text-slate-300">
              <Bell className="w-4.5 h-4.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-[8px] text-white w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {unreadCount}
                </span>
              )}
            </Link>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 bg-white/5 border border-white/10 rounded-xl text-slate-300 hover:text-white"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="lg:hidden mt-3 p-3 bg-slate-900 border border-white/10 rounded-2xl flex flex-col gap-1.5 transition-all">
          <NavLink 
            to="/" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`
            }
          >
            Dashboard
          </NavLink>
          <NavLink 
            to="/plan-trip" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`
            }
          >
            Plan Trip
          </NavLink>
          <NavLink 
            to="/my-trips" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`
            }
          >
            My Trips
          </NavLink>
          <NavLink 
            to="/recommendations" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`
            }
          >
            Recommendations
          </NavLink>
          <NavLink 
            to="/map" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`
            }
          >
            Map
          </NavLink>
          <NavLink 
            to="/documents" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`
            }
          >
            Documents
          </NavLink>
          <NavLink 
            to="/profile" 
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => 
              `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`
            }
          >
            My Profile
          </NavLink>
          <div className="h-px bg-white/10 my-1"></div>
          <button 
            onClick={handleLogout}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-pink-400 hover:bg-pink-600/10 transition-all"
          >
            Log Out
          </button>
        </div>
      )}
    </nav>
  );
}
