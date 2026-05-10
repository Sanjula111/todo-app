import React, { useState } from 'react';
import './TodoInput.css';

const PRIORITIES = [
  { value: 'low', label: 'Low', color: '#7db87d' },
  { value: 'normal', label: 'Normal', color: '#d4a843' },
  { value: 'high', label: 'High', color: '#c84b2f' },
];

function TodoInput({ onAdd, search, onSearch }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('normal');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority);
    setText('');
  };

  return (
    <div className="input-card">
      <form className="todo-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            className="todo-input"
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="What needs to be done?"
            autoFocus
          />
          <button className="add-btn" type="submit" disabled={!text.trim()}>
            <span>+</span>
          </button>
        </div>
        <div className="form-meta">
          <div className="priority-group">
            <span className="meta-label">Priority:</span>
            {PRIORITIES.map(p => (
              <button
                key={p.value}
                type="button"
                className={`priority-btn ${priority === p.value ? 'active' : ''}`}
                style={{ '--p-color': p.color }}
                onClick={() => setPriority(p.value)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={e => onSearch(e.target.value)}
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default TodoInput;
