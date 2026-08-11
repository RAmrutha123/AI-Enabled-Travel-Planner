import React from 'react';
import { seedDocuments } from '../services/dbSimulator';
import { Eye, FileText, CheckCircle2 } from 'lucide-react';

export default function SavedTripsView({ savedTrips, onViewTrip }) {
  return (
    <div>
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h2 className="card-title">🧳 My Saved Trips (Firestore Database)</h2>
        <div className="saved-trips-grid">
          {savedTrips.map((t) => (
            <div key={t.id} className="saved-trip-card" style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid var(--border-glass)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem',
              marginTop: '1rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ color: '#fff', fontSize: '1.1rem' }}>✈️ {t.destination}</h3>
                <span className="status-badge">Active</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: '0.5rem 0' }}>
                {t.durationDays} Days • {t.budgetTier} • {t.companionType}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>${t.totalCostEst} Total Est.</span>
                <button className="btn-secondary" onClick={() => onViewTrip(t)}>
                  <Eye size={14} /> View Details (Parallax)
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">📁 Travel Documents Repository</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1rem' }}>
          Secure cloud storage for flight tickets, hotel vouchers, boarding passes, and travel health insurance.
        </p>
        <div className="documents-grid">
          {seedDocuments.map((doc) => (
            <div key={doc.id} className="doc-card">
              <div className="doc-icon">{doc.icon}</div>
              <div className="doc-info">
                <h4>{doc.title}</h4>
                <p>{doc.type} • {doc.destination}</p>
                <small style={{ color: 'var(--text-muted)' }}>{doc.date}</small>
              </div>
              <div className="doc-actions">
                <span className="doc-badge">{doc.status}</span>
                <button className="btn-sm" onClick={() => alert(`Opening document: ${doc.title}`)}>View File</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
