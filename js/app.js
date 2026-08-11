/**
 * Destify AI - Main Application Controller
 * Handles user interactions, form submissions, Google OAuth modal,
 * Places Autocomplete dropdown, real-time updates triggering, and tab switching.
 */

class AppController {
  constructor() {
    this.selectedBudget = 'Moderate';
    this.selectedCompanion = 'Solo Adventure';
    this.selectedStyle = 'Culture';
    this.init();
  }

  init() {
    document.addEventListener('DOMContentLoaded', () => {
      this.bindTabNavigation();
      this.bindFormControls();
      this.bindModalHandlers();
      this.bindAutocomplete();
      this.bindOAuth();
      this.generateInitialTrip();
      ui.renderSavedTrips();
      ui.renderDocuments();
      ui.renderAlerts();
      ui.renderAccuracyTable();
    });
  }

  bindTabNavigation() {
    const tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const targetId = tab.getAttribute('data-tab');
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        const targetContent = document.getElementById(targetId);
        if (targetContent) targetContent.classList.add('active');
      });
    });
  }

  bindFormControls() {
    // Days range slider
    const slider = document.getElementById('trip-days');
    const valLabel = document.getElementById('trip-days-val');
    if (slider && valLabel) {
      slider.addEventListener('input', (e) => {
        valLabel.innerText = `${e.target.value} Days`;
      });
    }

    // Budget card selector
    const budgetCards = document.querySelectorAll('#budget-cards .selection-card');
    budgetCards.forEach(card => {
      card.addEventListener('click', () => {
        budgetCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.selectedBudget = card.getAttribute('data-value');
      });
    });

    // Companion card selector (Fig 7)
    const companionCards = document.querySelectorAll('#companion-cards .selection-card');
    companionCards.forEach(card => {
      card.addEventListener('click', () => {
        companionCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.selectedCompanion = card.getAttribute('data-value');
      });
    });

    // Form Submit
    const form = document.getElementById('destify-planner-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handlePlanGeneration();
      });
    }
  }

  bindAutocomplete() {
    const input = document.getElementById('destination-input');
    const dropdown = document.getElementById('autocomplete-dropdown');
    if (!input || !dropdown) return;

    const sampleLocations = [
      'Norway (Oslo, Fjords)',
      'Japan (Tokyo, Kyoto, Osaka)',
      'France (Paris, Nice, Lyon)',
      'Indonesia (Bali, Ubud)',
      'Switzerland (Swiss Alps, Zurich)',
      'USA (New York City, San Francisco)'
    ];

    input.addEventListener('focus', () => {
      this.showAutocompleteList(sampleLocations);
    });

    input.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const filtered = sampleLocations.filter(loc => loc.toLowerCase().includes(query));
      this.showAutocompleteList(filtered);
    });

    document.addEventListener('click', (e) => {
      if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.style.display = 'none';
      }
    });
  }

  showAutocompleteList(list) {
    const dropdown = document.getElementById('autocomplete-dropdown');
    if (!dropdown) return;

    if (list.length === 0) {
      dropdown.style.display = 'none';
      return;
    }

    dropdown.innerHTML = list.map(item => `
      <div class="autocomplete-item" onclick="app.selectDestination('${item}')">
        <span>📍</span> ${item}
      </div>
    `).join('');
    dropdown.style.display = 'block';
  }

  selectDestination(val) {
    const input = document.getElementById('destination-input');
    const dropdown = document.getElementById('autocomplete-dropdown');
    if (input) input.value = val;
    if (dropdown) dropdown.style.display = 'none';
  }

  bindOAuth() {
    const loginBtn = document.getElementById('btn-google-oauth');
    if (loginBtn) {
      loginBtn.addEventListener('click', () => {
        ui.showToast('Authenticating via Google OAuth 2.0...', 'info');
        setTimeout(() => {
          ui.showToast('Successfully logged in as Akshata C P (Google Account)', 'success');
          document.getElementById('user-profile-badge').innerHTML = `
            <span class="status-dot green"></span>
            <span>Akshata C P (Google OAuth)</span>
          `;
        }, 1200);
      });
    }
  }

  bindModalHandlers() {
    const closeBtn = document.getElementById('btn-close-map-modal');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => ui.closeMapModal());
    }
  }

  handlePlanGeneration() {
    const destInput = document.getElementById('destination-input');
    const daysInput = document.getElementById('trip-days');

    const destination = destInput ? destInput.value : 'Norway';
    const days = daysInput ? parseInt(daysInput.value) : 2;

    ui.showToast('Generating AI Trip Itinerary & Recommendations...', 'info');

    setTimeout(() => {
      const data = window.aiEngine.generateItinerary({
        destination,
        days,
        budgetTier: this.selectedBudget,
        companionType: this.selectedCompanion,
        travelStyle: this.selectedStyle
      });

      ui.renderItinerary(data);
      ui.showToast('Itinerary & Place Recommendations Generated!', 'success');

      // Scroll to results
      const resultsEl = document.getElementById('itinerary-results');
      if (resultsEl) resultsEl.scrollIntoView({ behavior: 'smooth' });
    }, 600);
  }

  generateInitialTrip() {
    const initialData = window.aiEngine.generateItinerary({
      destination: 'Norway (Oslo)',
      days: 2,
      budgetTier: 'Moderate',
      companionType: 'Solo Adventure',
      travelStyle: 'Culture'
    });
    ui.renderItinerary(initialData);
  }

  saveCurrentTrip() {
    if (!ui.currentItinerary) return;
    const newTrip = {
      id: `trip_${Date.now()}`,
      destination: ui.currentItinerary.metadata.destination,
      durationDays: ui.currentItinerary.metadata.days,
      budgetTier: ui.currentItinerary.metadata.budgetTier,
      companionType: ui.currentItinerary.metadata.companionType,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'Active',
      totalCostEst: ui.currentItinerary.summary.totalCost,
      hotels: ui.currentItinerary.hotels,
      places: ui.currentItinerary.places
    };

    window.dbSim.db.trips.unshift(newTrip);
    window.dbSim.save();
    ui.renderSavedTrips();
    ui.showToast('Trip successfully saved to Firestore Database!', 'success');
  }

  triggerSimulatedAlert() {
    const newAlert = {
      id: `alt_${Date.now()}`,
      type: 'Weather Update',
      severity: 'Warning',
      time: 'Just now',
      title: '🌧️ Fjord Heavy Rain Alert - Afternoon Day 1',
      message: 'Sudden rain detected near Oslofjord harbor. AI contingency plan engaged: Indoor Akershus Castle & Art Museum alternative activated.',
      actionRequired: true
    };

    window.dbSim.db.alerts.unshift(newAlert);
    window.dbSim.save();
    ui.renderAlerts();

    if (ui.currentItinerary) {
      ui.currentItinerary = window.aiEngine.generateContingencyPlan(ui.currentItinerary, 'Heavy Fjord Rain');
      ui.renderItinerary(ui.currentItinerary);
    }

    ui.showToast('Real-time weather alert received! AI Itinerary dynamically adjusted.', 'warning');
  }
}

window.app = new AppController();
