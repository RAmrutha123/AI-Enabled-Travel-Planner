# Destify AI | Artificial Intelligence-Enabled Travel Planner

> **IEEE Research Paper Implementation**  
> **Authors**: Akshata C P, Jyotsna A J, Rakshitha V, Vaishnavi D, Shwetha L, Sanjeevakumar M. Hatture  
> **Department**: Information Science and Engineering, Nagarjuna College of Engineering and Technology, Bengaluru, India  
> **Tech Stack**: HTML5, Vanilla CSS3 (Glassmorphism), JavaScript (ES6+), Google OAuth 2.0, Firebase Firestore Simulator, Google Places Autocomplete, Google Generative AI (Gemini), Google Maps Navigation  

---

## 🌟 Executive Overview

**Destify AI** is an advanced, intelligent travel planning web application engineered to transform the travel planning process into a seamless, personalized, and secure digital experience. The system utilizes Natural Language Processing (NLP), strength-based user preference scoring, real-time alert integration, and secure Google OAuth authentication to reduce total trip planning time by **60%+** while achieving **98%–100% accuracy** across empirical user evaluations (Table I).

---

## 🚀 Key Features & Modules

- ✈️ **Travel Preferences Collection Form (Fig 7)**:
  - Google Places Autocomplete location search
  - Trip duration slider (1–10+ days)
  - Budget Tiers (*Budget-Friendly*, *Moderate*, *Luxury*)
  - Companion / Group Size selection (*Solo Adventure*, *Romantic Getaway*, *Family Fun*, *Friends' Escapade*)
- 🤖 **AI Recommendation & Scoring Engine (Fig 4a & 4b)**:
  - Generates day-by-day organized itineraries
  - Hotel recommendations with prices, ratings, and amenities (Fig 4a)
  - Visitor Places recommendations with ticket pricing, duration, and historical notes (Fig 4b)
- 🗺️ **Map Navigation Integration (Fig 5 & 6)**:
  - Interactive map preview modals for hotels (`Navigating Maps to Hotel Accommodation`) and visiting places (`Navigating Maps to Visiting Place`)
- 🧳 **My Trips & Travel Documents Repository**:
  - Saved trip database backed by Firestore model
  - Storage for Flight Tickets, Hotel Vouchers, and Travel Health Insurance
- 🌤️ **Real-Time Updates & Dynamic Replanning**:
  - Weather alerts and flight status monitoring with instant contingency route recalculations
- 📊 **Empirical Accuracy Evaluation (Table I)**:
  - Benchmark dashboard displaying testing results with 50 travelers aged 18 to 56 years (98%–100% accuracy)

---

## 📊 Experimental Results (Table I)

| Sl. No | Item of Recommendation | Correct | False | Accuracy (%) |
| :---: | :--- | :---: | :---: | :---: |
| 1 | Visitor Place Recommendation | 49 | 01 | **98%** |
| 2 | Hotel Recommendation | 50 | 00 | **100%** |
| 3 | Navigation for Accommodation | 49 | 01 | **98%** |
| 4 | Alternate Transportation | 50 | 00 | **100%** |
| 5 | Nearby Places and Day Plan | 50 | 00 | **100%** |

---

## 📁 Project Structure

```
c:\Users\R.AMRUTHA\Documents\AI-Enable travel\
├── index.html                   # Main single-page web app view & navigation tabs
├── css/
│   └── style.css                # Glassmorphism design system, cards, animations & modals
├── js/
│   ├── app.js                   # Main application controller & form event handlers
│   ├── ai_engine.js             # Strength-based AI recommendation & contingency scoring
│   ├── db_simulator.js          # Firestore database simulator, seed data & Table I metrics
│   └── ui.js                    # UI renderer, map navigation modal & toast notifications
└── README.md                    # Project documentation & execution guide
```

---

## 💻 How to Run the Application

1. Open the project folder `c:\Users\R.AMRUTHA\Documents\AI-Enable travel` in any file explorer or terminal.
2. Double-click `index.html` or open it in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Experience all interactive features:
   - Search destinations using the Autocomplete dropdown.
   - Choose travel budget and companion options.
   - Click **✨ Generate Trip** to view AI recommendations, Hotel cards (Fig 4a), and Place cards (Fig 4b).
   - Click on map buttons to inspect Google Maps navigation overlays (Fig 5 & 6).
   - Explore the **Trips & Docs**, **Real-Time Updates**, **Table I Results**, and **Security & DB** tabs.

---

## 📜 Citation & Credits

Published work by Department of Information Science and Engineering, Nagarjuna College of Engineering and Technology, Bengaluru, India.
- **Authors**: Akshata C P, Jyotsna A J, Rakshitha V, Vaishnavi D, Shwetha L, Sanjeevakumar M. Hatture.
