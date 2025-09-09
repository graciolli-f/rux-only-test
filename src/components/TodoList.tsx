import React, { memo } from 'react';
import { TodoItem } from './TodoItem';
import { Todo } from '../types/Todo';

// Following TodoList.rux constraints:
// - Key props required (no index keys)
// - Memoization required
// - No local state - pure component
// Following GlobalSpecs.rux constraints:
// - Memoization required
// - Empty state pattern required

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoList = memo<TodoListProps>(({ todos, onToggle, onDelete }) => {
  // No local state - pure component (per TodoList.rux)
  
  // Empty state handling (GlobalSpecs.rux requirement)
  if (todos.length === 0) {
    return (
      <div 
        className="empty-state"
        role="status"
        aria-live="polite"
        data-testid="empty-todo-list"
      >
        <h3>No todos yet</h3>
        <p>Add a todo above to get started!</p>
      </div>
    );
  }

  return (
    <div 
      role="list"
      aria-label={`Todo list with ${todos.length} items`}
      data-testid="todo-list"
    >
      {todos.map((todo) => (
        <TodoItem
          key={todo.id} // Key prop required, using todo.id not index (TodoList.rux constraint)
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
});

TodoList.displayName = 'TodoList';

export { TodoList };
