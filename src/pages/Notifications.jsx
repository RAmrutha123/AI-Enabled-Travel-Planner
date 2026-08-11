import React from 'react';
import { useAuth } from '../context/AuthContext';
import NotificationCard from '../components/NotificationCard';
import { Bell, CheckSquare, Trash2 } from 'lucide-react';

export default function Notifications() {
  const { notifications, markNotificationAsRead, clearAllNotifications } = useAuth();

  const handleRead = (id) => {
    markNotificationAsRead(id);
  };

  const handleClearAll = () => {
    clearAllNotifications();
    alert('Clear logs: All notification items have been wiped.');
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-8 animate-fade-in text-xs font-semibold">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Bell className="w-5 h-5 text-violet-400" />
            <span>Alerts & Notifications</span>
          </h2>
          <p className="text-slate-400 text-[11px] font-semibold mt-1">
            Flight status updates, extreme weather warnings, and booking coordinators
          </p>
        </div>

        {notifications.length > 0 && (
          <button
            onClick={handleClearAll}
            className="px-4.5 py-2.5 bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/25 text-slate-300 hover:text-red-400 font-extrabold rounded-2xl transition-all text-xs flex items-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Notifications list */}
      <div className="flex flex-col gap-4">
        {notifications.length === 0 ? (
          <div className="p-16 text-center bg-slate-900/40 border border-dashed border-white/10 rounded-3xl flex flex-col items-center gap-2.5 text-slate-500">
            <CheckSquare className="w-9 h-9 text-slate-600" />
            <h3 className="text-white text-sm font-black">All Caught Up!</h3>
            <p className="text-slate-500 text-xs font-semibold">No alerts or weather updates active right now.</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <NotificationCard
              key={notif.id}
              notification={notif}
              onRead={handleRead}
              onDelete={handleRead} // In simulation, we can mark read/delete
            />
          ))
        )}
      </div>

    </div>
  );
}
