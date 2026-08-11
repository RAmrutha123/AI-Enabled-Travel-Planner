import React from 'react';
import { seedAccuracyResults } from '../services/dbSimulator';

export default function AccuracyTable() {
  return (
    <div className="card">
      <h2 className="card-title">📊 Experimental Evaluation & System Accuracy</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
        Tested with 50 travelers aged between 18 and 56 years. Evaluated across 5 core recommendation categories with system response accuracy ranging between 98% and 100%.
      </p>

      <table className="table-custom">
        <thead>
          <tr>
            <th>Sl. No</th>
            <th>Item of Recommendation</th>
            <th>Correct Recommendations</th>
            <th>False Recommendations</th>
            <th>Accuracy (%)</th>
          </tr>
        </thead>
        <tbody>
          {seedAccuracyResults.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td><strong>{r.item}</strong></td>
              <td><span style={{ color: '#10b981', fontWeight: 700 }}>{r.correct}</span></td>
              <td><span style={{ color: '#f43f5e', fontWeight: 700 }}>{r.falseCount < 10 ? '0' + r.falseCount : r.falseCount}</span></td>
              <td><span className="accuracy-pill">{r.accuracy}%</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
