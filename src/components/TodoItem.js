import React, { useState, useRef, useEffect } from 'react';
import './TodoItem.css';

const PRIORITY_META = {
  high:   { label: 'High',   dot: '#c84b2f' },
  normal: { label: 'Normal', dot: '#d4a843' },
  low:    { label: 'Low',    dot: '#7db87d' },
};

function TodoItem({ todo, index, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [removing, setRemoving] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  const handleEdit = () => {
    if (!todo.completed) setIsEditing(true);
  };

  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') { setEditText(todo.text); setIsEditing(false); }
  };

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(todo.id), 260);
  };

  const pm = PRIORITY_META[todo.priority] || PRIORITY_META.normal;

  return (
    <li
      className={`todo-item ${todo.completed ? 'done' : ''} ${removing ? 'removing' : ''}`}
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      <button
        className={`check-btn ${todo.completed ? 'checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && <span className="check-icon">✓</span>}
      </button>

      <div className="item-body" onDoubleClick={handleEdit}>
        {isEditing ? (
          <input
            ref={inputRef}
            className="edit-input"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <>
            <span className="item-text">{todo.text}</span>
            <div className="item-meta">
              <span
                className="priority-dot"
                style={{ background: pm.dot }}
                title={`Priority: ${pm.label}`}
              />
              <span className="item-date">
                {new Date(todo.createdAt).toLocaleDateString('en-US', {
                  month: 'short', day: 'numeric'
                })}
              </span>
            </div>
          </>
        )}
      </div>

      <div className="item-actions">
        {!todo.completed && !isEditing && (
          <button className="action-btn edit" onClick={handleEdit} title="Edit">
            ✎
          </button>
        )}
        <button className="action-btn del" onClick={handleDelete} title="Delete">
          ✕
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
