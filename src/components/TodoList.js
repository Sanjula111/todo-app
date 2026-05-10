import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

function TodoList({ todos, onToggle, onDelete, onEdit, filter, search }) {
  if (todos.length === 0 && (filter !== 'all' || search)) {
    return (
      <div className="list-empty">
        <span>No tasks match your filter.</span>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo, i) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          index={i}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;
