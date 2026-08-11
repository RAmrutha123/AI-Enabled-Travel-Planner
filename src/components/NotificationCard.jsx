import React from 'react';
import { Bell, CloudSun, Plane, CheckCircle2, X } from 'lucide-react';

export default function NotificationCard({ notification, onRead, onDelete }) {
  const getIcon = (type) => {
    switch (type) {
      case 'flight': return <Plane className="w-4 h-4 text-cyan-400" />;
      case 'weather': return <CloudSun className="w-4 h-4 text-amber-400 animate-pulse" />;
      case 'reminder': return <Bell className="w-4 h-4 text-violet-400" />;
      default: return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
    }
  };

  const getBorderColor = (type, unread) => {
    if (!unread) return 'border-white/5 bg-slate-900/40 opacity-70';
    switch (type) {
      case 'flight': return 'border-cyan-500/30 bg-cyan-950/5';
      case 'weather': return 'border-amber-500/30 bg-amber-950/5';
      case 'reminder': return 'border-violet-500/30 bg-violet-950/5';
      default: return 'border-white/10 bg-slate-900/60';
    }
  };

  return (
    <div className={`p-4 rounded-2xl border text-xs font-semibold flex items-start gap-3.5 transition-all duration-300 ${getBorderColor(notification.type, notification.unread)}`}>
      {/* Icon frame */}
      <div className="p-2 bg-white/5 border border-white/10 rounded-xl shrink-0">
        {getIcon(notification.type)}
      </div>

      {/* Text Info */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center gap-2 mb-1">
          <h4 className="text-white text-xs font-black tracking-tight">{notification.title}</h4>
          <span className="text-[10px] text-slate-500 font-bold">{notification.timestamp}</span>
        </div>
        <p className="text-slate-400 text-[11px] leading-relaxed font-semibold">
          {notification.message}
        </p>

        {/* Read / Unread Marker actions */}
        {notification.unread && onRead && (
          <button
            onClick={() => onRead(notification.id)}
            className="text-[10px] text-cyan-400 hover:text-cyan-300 font-bold mt-2 hover:underline block"
          >
            Mark as read
          </button>
        )}
      </div>

      {/* Delete / Clear button */}
      {onDelete && (
        <button
          onClick={() => onDelete(notification.id)}
          className="p-1 bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-lg transition-all shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}

    </div>
  );
}
