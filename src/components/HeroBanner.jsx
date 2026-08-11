import React from 'react';

export default function HeroBanner() {
  return (
    <section className="hero-banner-destify">
      <h1>Discover Your Perfect Trip with Destify AI</h1>
      <p>
        Destify AI is your ultimate AI-powered travel companion. Tell us your travel preferences, and we'll craft the perfect itinerary just for you.
      </p>
      <button className="btn-hero-action" onClick={() => {
        const el = document.getElementById('destify-planner-form');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }}>
        Start Planning Now ↓
      </button>
    </section>
  );
}
