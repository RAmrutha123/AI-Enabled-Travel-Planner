import React, { useState } from 'react';
import { CloudSun, AlertTriangle, CheckCircle } from 'lucide-react';

export default function RealTimeAlertsView({ onTriggerAlert }) {
  const [alerts, setAlerts] = useState([
    {
      id: 'alt_01',
      title: '🌧️ Fjord Rain Advisory - Afternoon Day 1',
      time: '10 mins ago',
      message: 'Light coastal rainfall projected between 02:00 PM - 04:00 PM. AI recommendation updated: Visit Akershus Fortress Castle Interior first, then take covered harbor transport.'
    },
    {
      id: 'alt_02',
      title: '✈️ Flight SAS SK804 Status Normal',
      time: '1 hour ago',
      message: 'On-time departure confirmed from terminal. Calendar automatically synced.'
    }
  ]);

  const handleSimulate = () => {
    const newAlt = {
      id: `alt_${Date.now()}`,
      title: '🌧️ Fjord Heavy Rain Alert - Afternoon Day 1',
      time: 'Just now',
      message: 'Sudden rain detected near Oslofjord harbor. AI contingency plan engaged: Indoor Akershus Castle & Art Museum alternative activated.'
    };
    setAlerts([newAlt, ...alerts]);
    onTriggerAlert('Heavy Fjord Rain');
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 className="card-title" style={{ marginBottom: 0 }}>🌤️ Real-Time Updates & Flight Status Monitor</h2>
        <button className="btn-secondary" onClick={handleSimulate}>
          ⚡ Simulate Weather Alert
        </button>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
        Continuous monitoring of weather disruptions, flight status, and automated contingency itinerary adjustments.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {alerts.map((alt) => (
          <div key={alt.id} style={{
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid var(--border-glass)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <h4 style={{ color: '#fff', fontSize: '1rem' }}>{alt.title}</h4>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{alt.time}</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>{alt.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
