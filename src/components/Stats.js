import React from 'react';
import './Stats.css';

function Stats({ stats }) {
  const pct = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  return (
    <div className="stats-card">
      <div className="stats-row">
        <div className="stat">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat">
          <span className="stat-value accent">{stats.active}</span>
          <span className="stat-label">Remaining</span>
        </div>
        <div className="stat">
          <span className="stat-value gold">{stats.completed}</span>
          <span className="stat-label">Done</span>
        </div>
        <div className="stat">
          <span className="stat-value">{pct}%</span>
          <span className="stat-label">Progress</span>
        </div>
      </div>
      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default Stats;
