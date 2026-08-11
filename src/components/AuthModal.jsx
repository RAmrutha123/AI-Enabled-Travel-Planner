import React from 'react';
import { useAuth } from '../context/AuthContext';
import { X, LogIn } from 'lucide-react';

export default function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, loginGoogle } = useAuth();

  if (!isAuthModalOpen) return null;

  return (
    <div className="modal-overlay" onClick={() => setIsAuthModalOpen(false)}>
      <div className="modal-content" style={{ maxWidth: '420px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Authentication & Login</h3>
          <button className="btn-close-modal" onClick={() => setIsAuthModalOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <div style={{ padding: '1.75rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Log in using Google OAuth 2.0 to access your personalized travel plans, document repository, and live alerts.
          </p>
          <button className="btn-primary" onClick={loginGoogle} style={{ justifyContent: 'center' }}>
            <LogIn size={18} /> Continue with Google OAuth 2.0
          </button>
        </div>
      </div>
    </div>
  );
}
