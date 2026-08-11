import React, { useState } from 'react';
import { MapPin, Calendar, DollarSign, Users, Sparkles } from 'lucide-react';

export default function TravelForm({ onSubmit }) {
  const [destination, setDestination] = useState('Norway (Oslo)');
  const [days, setDays] = useState(2);
  const [budgetTier, setBudgetTier] = useState('Moderate');
  const [companionType, setCompanionType] = useState('Solo Adventure');
  const [showAutocomplete, setShowAutocomplete] = useState(false);

  const locations = [
    'Norway (Oslo, Fjords)',
    'Japan (Tokyo, Kyoto, Osaka)',
    'France (Paris, Nice, Lyon)',
    'Indonesia (Bali, Ubud)',
    'Switzerland (Swiss Alps, Zurich)',
    'USA (New York City, San Francisco)'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ destination, days, budgetTier, companionType });
  };

  return (
    <aside className="card">
      <h2 className="card-title">
        <Sparkles size={20} color="#6366f1" /> Travel Preferences
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
        Help us understand your travel plans by providing details below. We'll tailor recommendations for your ideal journey.
      </p>

      <form id="destify-planner-form" onSubmit={handleSubmit}>
        {/* Destination with Google Places Autocomplete */}
        <div className="form-group">
          <label className="form-label">What is your Destination?</label>
          <input
            type="text"
            className="form-control"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            onFocus={() => setShowAutocomplete(true)}
            placeholder="Search for places..."
          />
          {showAutocomplete && (
            <div className="autocomplete-dropdown">
              {locations.map((loc, idx) => (
                <div
                  key={idx}
                  className="autocomplete-item"
                  onClick={() => {
                    setDestination(loc);
                    setShowAutocomplete(false);
                  }}
                >
                  <MapPin size={14} color="#06b6d4" /> {loc}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Days range slider */}
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label className="form-label">For how many days are you planning?</label>
            <span style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.9rem' }}>{days} Days</span>
          </div>
          <div className="range-slider">
            <input
              type="range"
              className="range-input"
              min="1"
              max="10"
              value={days}
              onChange={(e) => setDays(parseInt(e.target.value))}
            />
          </div>
        </div>

        {/* Budget cards (Paper Fig 7) */}
        <div className="form-group">
          <label className="form-label">What is your budget?</label>
          <div className="selection-cards-grid">
            {[
              { title: 'Budget-Friendly', desc: 'Travel smart, spend less' },
              { title: 'Moderate', desc: 'Balance comfort and cost' },
              { title: 'Luxury', desc: 'Indulge in lavish experiences' }
            ].map((b) => (
              <div
                key={b.title}
                className={`selection-card ${budgetTier === b.title ? 'selected' : ''}`}
                onClick={() => setBudgetTier(b.title)}
              >
                <div className="selection-card-title">{b.title}</div>
                <div className="selection-card-desc">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Companion cards (Paper Fig 7) */}
        <div className="form-group">
          <label className="form-label">Who do you plan on travelling with?</label>
          <div className="selection-cards-grid">
            {[
              { title: 'Solo Adventure', desc: 'Embark on self-discovery' },
              { title: 'Romantic Getaway', desc: 'Experience the world together' },
              { title: 'Family Fun', desc: 'Create unforgettable memories' },
              { title: 'Friends\' Escapade', desc: 'Thrilling adventures with pals' }
            ].map((c) => (
              <div
                key={c.title}
                className={`selection-card ${companionType === c.title ? 'selected' : ''}`}
                onClick={() => setCompanionType(c.title)}
              >
                <div className="selection-card-title">{c.title}</div>
                <div className="selection-card-desc">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" className="btn-primary">
          ✨ Generate Trip
        </button>
      </form>
    </aside>
  );
}
