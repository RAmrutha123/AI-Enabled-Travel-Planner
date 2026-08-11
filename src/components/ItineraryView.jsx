import React from 'react';
import { MapPin, Hotel, Calendar, Download, Bookmark, Zap } from 'lucide-react';

export default function ItineraryView({ itinerary, onOpenMap, onSaveTrip }) {
  if (!itinerary) return null;

  const { metadata, hotels, places, days } = itinerary;

  return (
    <section className="card">
      {/* Hero Bar */}
      <div className="destify-trip-hero">
        <div>
          <span className="badge-pill">✨ Destify AI Generated Itinerary</span>
          <h2 className="trip-destination-title">Discover Your Perfect Trip to {metadata.destination}</h2>
          <p className="trip-meta-subtitle">
            Duration: <strong>{metadata.days} days</strong> • Budget: <strong>{metadata.budgetTier}</strong> • Traveling with: <strong>{metadata.companionType}</strong>
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-primary" onClick={onSaveTrip}>
            <Bookmark size={16} /> Save to Firestore
          </button>
        </div>
      </div>

      {/* Benchmark Bar */}
      <div className="benchmark-highlight-bar">
        <div style={{ fontSize: '1.25rem' }}>⚡</div>
        <div>
          <strong>AI Algorithm Generation Time: {metadata.algorithmExecutionMs}ms</strong>
          <span style={{ opacity: 0.85, marginLeft: '0.5rem' }}>
            (Manual Research: ~{metadata.manualPlanningMins} mins ➔ AI Instant: ~{metadata.aiPlanningMins} mins = <strong>{metadata.timeSavedPercent}% Time Saved</strong>)
          </span>
        </div>
      </div>

      {/* Hotel Recommendations Section (Paper Fig 4a) */}
      <div className="section-block">
        <div className="section-header">
          <h3 className="section-title">🏨 Hotel Recommendations</h3>
          <span className="section-subtitle">AI-curated lodging tailored to {metadata.budgetTier} tier</span>
        </div>
        <div className="hotel-cards-grid">
          {hotels.map((h) => (
            <div key={h.id} className="hotel-card">
              <div className="hotel-card-img" style={{ backgroundImage: `url('${h.image}')` }}>
                <span className="hotel-rating">⭐ {h.rating}</span>
              </div>
              <div className="hotel-card-body">
                <h4 className="hotel-name">{h.name}</h4>
                <p className="hotel-address">{h.address}</p>
                <div className="hotel-price-tag">${h.pricePerNight} <small>/ night</small></div>
                <button
                  className="btn-map-link"
                  onClick={() => onOpenMap(`Hotel: ${h.name}`, h.mapQuery)}
                >
                  📍 Navigating Maps to Hotel Accommodation
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Places to Visit Section (Paper Fig 4b) */}
      <div className="section-block">
        <div className="section-header">
          <h3 className="section-title">📍 Places to Visit</h3>
          <span className="section-subtitle">Top attractions ordered by geographical proximity & schedule</span>
        </div>
        <div className="places-cards-grid">
          {places.map((p) => (
            <div key={p.id} className="place-card">
              <div className="place-card-img" style={{ backgroundImage: `url('${p.image}')` }}>
                <span className="place-day-tag">Day {p.day}</span>
              </div>
              <div className="place-card-body">
                <h4 className="place-name">📍 {p.name}</h4>
                <div className="place-meta-item">⭐ Rating: {p.rating}</div>
                <div className="place-meta-item">🎟️ Ticket Price: {p.ticketPrice}</div>
                <div className="place-meta-item">⏱️ Travel Time: {p.travelTime}</div>
                <p className="place-desc">{p.desc}</p>
                <button
                  className="btn-map-link"
                  onClick={() => onOpenMap(`Visiting Place: ${p.name}`, p.mapQuery)}
                >
                  🗺️ Navigating Maps to Visiting Place
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Day Timeline */}
      <div className="section-block">
        <div className="section-header">
          <h3 className="section-title">📅 Day-by-Day Travel Itinerary</h3>
        </div>
        <div className="timeline-container">
          {days.map((d) => (
            <div key={d.dayNumber} className="timeline-day-card">
              <div className="day-card-header">
                <h4>{d.title}</h4>
                <span className="day-cost-badge">Est. Day Cost: ${d.estimatedDayCost}</span>
              </div>
              <div className="day-activities-list">
                {d.activities.map((act, idx) => (
                  <div key={idx} className={`activity-slot-item ${act.isContingency ? 'contingency-item' : ''}`}>
                    <div className="slot-time">{act.time}</div>
                    <div className="slot-details">
                      <h5>{act.name}</h5>
                      <p>{act.desc}</p>
                      <div className="slot-meta">
                        <span>⏱️ {act.duration}</span>
                        <span>💵 Est. ${act.cost}</span>
                        <span className="tip-badge">💡 Tip: {act.insiderTip}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
