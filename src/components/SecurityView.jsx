import React from 'react';

export default function SecurityView() {
  return (
    <div className="card">
      <h2 className="card-title">🛡️ Security, Privacy & Google OAuth Architecture</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
        Ensures secure authentication utilizing <strong>Google OAuth 2.0</strong>, encrypted data transmission, and strict GDPR privacy compliance. User profiles are isolated with zero unauthorized data breach incidents across simulated testing.
      </p>
      <div className="status-badge" style={{ marginTop: '1rem', display: 'inline-flex' }}>
        <span className="status-dot"></span>
        <span>Zero Data Breaches Verified</span>
      </div>
    </div>
  );
}
