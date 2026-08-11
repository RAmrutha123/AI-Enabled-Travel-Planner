import React from 'react';
import { FileText, Eye, Download, Trash2 } from 'lucide-react';

export default function DocumentCard({ document, onView, onDownload, onDelete }) {
  return (
    <div className="bg-slate-900/60 border border-white/10 hover:border-white/15 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-300">
      
      {/* File Info */}
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="text-2xl p-2.5 bg-white/5 border border-white/10 rounded-xl shrink-0">
          {document.icon || '📄'}
        </div>
        <div className="min-w-0">
          <h4 className="text-white text-xs font-black truncate tracking-tight">{document.title}</h4>
          <p className="text-slate-400 text-[10px] font-semibold mt-0.5 truncate">
            {document.type} • Destination: {document.destination}
          </p>
          <div className="flex gap-2 text-[9px] text-slate-500 font-bold mt-1">
            <span>Size: {document.size || 'N/A'}</span>
            <span>•</span>
            <span>Date: {document.date}</span>
          </div>
        </div>
      </div>

      {/* Badges & Actions */}
      <div className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0 shrink-0">
        <span className="text-[9px] font-bold px-2 py-0.5 bg-cyan-600/20 text-cyan-300 border border-cyan-500/25 rounded-md uppercase">
          {document.status}
        </span>

        <div className="flex gap-1.5">
          <button
            onClick={() => onView(document)}
            className="p-2 bg-white/5 hover:bg-white/10 hover:text-cyan-400 text-slate-400 rounded-xl transition-all"
            title="View Document"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={() => onDownload(document)}
            className="p-2 bg-white/5 hover:bg-white/10 hover:text-violet-400 text-slate-400 rounded-xl transition-all"
            title="Download Document"
          >
            <Download className="w-3.5 h-3.5" />
          </button>

          {onDelete && (
            <button
              onClick={() => onDelete(document.id)}
              className="p-2 bg-white/5 hover:bg-red-500/20 hover:text-red-400 text-slate-400 rounded-xl transition-all"
              title="Delete Document"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
}
