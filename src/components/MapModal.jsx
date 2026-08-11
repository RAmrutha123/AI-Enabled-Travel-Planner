import React from 'react';
import { X } from 'lucide-react';

export default function MapModal({ isOpen, title, mapQuery, onClose }) {
  if (!isOpen) return null;

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="btn-close-modal" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <iframe src={mapUrl} title={title} loading="lazy"></iframe>
        </div>
      </div>
    </div>
  );
}
