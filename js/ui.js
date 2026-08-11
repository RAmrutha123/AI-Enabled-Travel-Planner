/**
 * Destify AI - UI Renderer & Modal Manager
 * Manages view switching, interactive map overlays (Fig 5 & 6),
 * Hotel & Place grids (Fig 4a & 4b), Documents Repository, and Table I Evaluation.
 */

class UIRenderer {
  constructor() {
    this.currentItinerary = null;
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${type === 'success' ? '✅' : (type === 'warning' ? '⚠️' : 'ℹ️')}</span>
      <span class="toast-text">${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  renderItinerary(data) {
    this.currentItinerary = data;
    const container = document.getElementById('itinerary-results');
    if (!container) return;

    const { metadata, summary, hotels, places, days } = data;

    let html = `
      <!-- Trip Header Banner -->
      <div class="destify-trip-hero">
        <div class="hero-text-content">
          <span class="badge-pill">✨ Destify AI Generated Itinerary</span>
          <h2 class="trip-destination-title">Discover Your Perfect Trip to ${metadata.destination}</h2>
          <p class="trip-meta-subtitle">
            Duration: <strong>${metadata.days} days</strong> • Budget: <strong>${metadata.budgetTier}</strong> • Traveling with: <strong>${metadata.companionType}</strong>
          </p>
        </div>
        <div class="hero-actions">
          <button class="btn-secondary" onclick="ui.exportJSON()">📥 Export JSON</button>
          <button class="btn-primary" onclick="app.saveCurrentTrip()">💾 Save to Firestore</button>
        </div>
      </div>

      <!-- Efficiency Benchmark Bar -->
      <div class="benchmark-highlight-bar">
        <div class="benchmark-badge-icon">⚡</div>
        <div>
          <strong>AI Algorithm Generation Time: ${metadata.algorithmExecutionMs}ms</strong>
          <span style="opacity: 0.85; margin-left: 0.5rem;">
            (Manual Research: ~${metadata.manualPlanningMins} mins ➔ AI Instant: ~${metadata.aiPlanningMins} mins = <strong>${metadata.timeSavedPercent}% Time Saved</strong>)
          </span>
        </div>
      </div>

      <!-- Hotel Recommendations Section (Paper Fig 4a) -->
      <div class="section-block">
        <div class="section-header">
          <h3 class="section-title">🏨 Hotel Recommendations</h3>
          <span class="section-subtitle">AI-curated lodging tailored to ${metadata.budgetTier} tier</span>
        </div>
        <div class="hotel-cards-grid">
          ${hotels.map(h => `
            <div class="hotel-card">
              <div class="hotel-card-img" style="background-image: url('${h.image}')">
                <span class="hotel-rating">⭐ ${h.rating}</span>
              </div>
              <div class="hotel-card-body">
                <h4 class="hotel-name">${h.name}</h4>
                <p class="hotel-address">${h.address}</p>
                <div class="hotel-price-tag">$${h.pricePerNight} <small>/ night</small></div>
                <button class="btn-map-link" onclick="ui.openMapModal('${h.name}', '${h.mapQuery}', 'hotel')">
                  📍 Navigating Maps to Hotel Accommodation
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Places to Visit Section (Paper Fig 4b) -->
      <div class="section-block">
        <div class="section-header">
          <h3 class="section-title">📍 Places to Visit</h3>
          <span class="section-subtitle">Top attractions ordered by geographical proximity & schedule</span>
        </div>
        <div class="places-cards-grid">
          ${places.map(p => `
            <div class="place-card">
              <div class="place-card-img" style="background-image: url('${p.image}')">
                <span class="place-day-tag">Day ${p.day}</span>
              </div>
              <div class="place-card-body">
                <h4 class="place-name">📍 ${p.name}</h4>
                <div class="place-meta-item">⭐ Rating: ${p.rating}</div>
                <div class="place-meta-item">🎟️ Ticket Price: ${p.ticketPrice}</div>
                <div class="place-meta-item">⏱️ Travel Time: ${p.travelTime}</div>
                <p class="place-desc">${p.desc}</p>
                <button class="btn-map-link" onclick="ui.openMapModal('${p.name}', '${p.mapQuery}', 'place')">
                  🗺️ Navigating Maps to Visiting Place
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Day by Day Timeline Section -->
      <div class="section-block">
        <div class="section-header">
          <h3 class="section-title">📅 Day-by-Day Travel Itinerary</h3>
        </div>
        <div class="timeline-container">
          ${days.map(d => `
            <div class="timeline-day-card">
              <div class="day-card-header">
                <h4>${d.title}</h4>
                <span class="day-cost-badge">Est. Day Cost: $${d.estimatedDayCost}</span>
              </div>
              <div class="day-activities-list">
                ${d.activities.map(act => `
                  <div class="activity-slot-item ${act.isContingency ? 'contingency-item' : ''}">
                    <div class="slot-time">${act.time}</div>
                    <div class="slot-details">
                      <h5>${act.name}</h5>
                      <p>${act.desc}</p>
                      <div class="slot-meta">
                        <span>⏱️ ${act.duration}</span>
                        <span>💵 Est. $${act.cost}</span>
                        <span class="tip-badge">💡 Tip: ${act.insiderTip}</span>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.innerHTML = html;
  }

  openMapModal(title, mapQuery, type) {
    const modal = document.getElementById('map-modal');
    const iframe = document.getElementById('map-iframe');
    const modalTitle = document.getElementById('map-modal-title');
    
    if (!modal || !iframe || !modalTitle) return;

    modalTitle.innerText = type === 'hotel' ? `Navigating Maps to Hotel: ${title}` : `Navigating Maps to Visiting Place: ${title}`;
    iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
    modal.classList.add('active');
  }

  closeMapModal() {
    const modal = document.getElementById('map-modal');
    const iframe = document.getElementById('map-iframe');
    if (modal) modal.classList.remove('active');
    if (iframe) iframe.src = '';
  }

  renderSavedTrips() {
    const container = document.getElementById('saved-trips-list');
    if (!container) return;

    const trips = window.dbSim.db.trips;
    if (trips.length === 0) {
      container.innerHTML = `<p style="color: var(--text-muted);">No saved trips yet. Generate a trip and click 'Save to Firestore'.</p>`;
      return;
    }

    container.innerHTML = `
      <div class="saved-trips-grid">
        ${trips.map(t => `
          <div class="saved-trip-card">
            <div class="saved-trip-header">
              <h3>✈️ ${t.destination}</h3>
              <span class="status-badge">${t.status}</span>
            </div>
            <p style="color: var(--text-muted); font-size: 0.9rem;">
              ${t.durationDays} Days • ${t.budgetTier} • ${t.companionType}
            </p>
            <div style="margin-top: 1rem; display: flex; justify-content: space-between; align-items: center;">
              <span style="font-weight: 700; color: var(--primary);">$${t.totalCostEst} Total Est.</span>
              <button class="btn-secondary" onclick="ui.viewTripDetails('${t.id}')">👁️ View Details (Parallax)</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  renderDocuments() {
    const container = document.getElementById('documents-list');
    if (!container) return;

    const docs = window.dbSim.db.documents;
    container.innerHTML = `
      <div class="documents-grid">
        ${docs.map(doc => `
          <div class="doc-card">
            <div class="doc-icon">${doc.icon}</div>
            <div class="doc-info">
              <h4>${doc.title}</h4>
              <p>${doc.type} • ${doc.destination}</p>
              <small style="color: var(--text-muted);">${doc.date}</small>
            </div>
            <div class="doc-actions">
              <span class="doc-badge">${doc.status}</span>
              <button class="btn-sm" onclick="ui.showToast('Downloading document ${doc.title}...', 'success')">📥 View File</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  renderAlerts() {
    const container = document.getElementById('alerts-list');
    if (!container) return;

    const alerts = window.dbSim.db.alerts;
    container.innerHTML = `
      <div class="alerts-container">
        ${alerts.map(alt => `
          <div class="alert-card ${alt.severity.toLowerCase()}">
            <div class="alert-header">
              <h4>${alt.title}</h4>
              <span class="alert-time">${alt.time}</span>
            </div>
            <p>${alt.message}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  renderAccuracyTable() {
    const container = document.getElementById('accuracy-tbody');
    if (!container) return;

    const results = window.dbSim.db.accuracyResults;
    container.innerHTML = results.map(r => `
      <tr>
        <td>${r.id}</td>
        <td><strong>${r.item}</strong></td>
        <td><span style="color: #10b981; font-weight: 700;">${r.correct}</span></td>
        <td><span style="color: #f43f5e; font-weight: 700;">${r.falseCount < 10 ? '0' + r.falseCount : r.falseCount}</span></td>
        <td><span class="accuracy-pill">${r.accuracy}%</span></td>
      </tr>
    `).join('');
  }

  exportJSON() {
    if (!this.currentItinerary) return;
    const blob = new Blob([JSON.stringify(this.currentItinerary, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Destify_AI_Itinerary_${this.currentItinerary.metadata.destination}.json`;
    a.click();
    this.showToast('Itinerary JSON exported successfully!', 'success');
  }

  viewTripDetails(tripId) {
    this.showToast(`Loading parallax details view for trip ${tripId}...`, 'info');
    const trip = window.dbSim.db.trips.find(t => t.id === tripId);
    if (trip && trip.hotels && trip.places) {
      const formattedData = window.aiEngine.generateItinerary({
        destination: trip.destination,
        days: trip.durationDays,
        budgetTier: trip.budgetTier,
        companionType: trip.companionType
      });
      this.renderItinerary(formattedData);
      document.querySelector('[data-tab="tab-planner"]').click();
    }
  }
}

window.ui = new UIRenderer();
