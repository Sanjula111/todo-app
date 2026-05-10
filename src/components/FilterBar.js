import React from 'react';
import './FilterBar.css';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

function FilterBar({ filter, onFilter, onClearCompleted, completedCount }) {
  return (
    <div className="filter-bar">
      <div className="filter-tabs">
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={`filter-tab ${filter === f.value ? 'active' : ''}`}
            onClick={() => onFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className="clear-btn" onClick={onClearCompleted}>
          Clear done ({completedCount})
        </button>
      )}
    </div>
  );
}

export default FilterBar;
