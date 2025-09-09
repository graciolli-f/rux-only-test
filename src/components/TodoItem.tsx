import React, { useState, useCallback, memo, KeyboardEvent } from 'react';
import styles from '../styles/TodoItem.module.css';
import { Todo } from '../types/Todo';

// Following TodoItem.rux constraints:
// - Click and keyboard handlers required
// - ARIA labels required  
// - No any types
// Following GlobalSpecs.rux constraints:
// - Memoization required
// - Keyboard navigation required
// - Focus management required
// - ARIA label required

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoItem = memo<TodoItemProps>(({ todo, onToggle, onDelete }) => {
  // Local UI state only (per TodoItem.rux)
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(todo.text);

  // Memoized callbacks for performance (GlobalSpecs.rux requirement)
  const handleToggle = useCallback(() => {
    onToggle(todo.id);
  }, [todo.id, onToggle]);

  const handleDelete = useCallback(() => {
    onDelete(todo.id);
  }, [todo.id, onDelete]);

  const handleEdit = useCallback(() => {
    setIsEditing(true);
    setEditText(todo.text);
  }, [todo.text]);

  const handleSave = useCallback(() => {
    // Input validation (GlobalSpecs.rux requirement)
    if (editText.trim()) {
      // Note: In a real app, this would update the todo text
      // For this demo, we'll just exit edit mode
      setIsEditing(false);
    }
  }, [editText]);

  const handleCancel = useCallback(() => {
    setIsEditing(false);
    setEditText(todo.text);
  }, [todo.text]);

  // Keyboard handler (TodoItem.rux requirement)
  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  }, [handleSave, handleCancel]);

  // Click handler for checkbox (TodoItem.rux requirement)
  const handleCheckboxClick = useCallback(() => {
    handleToggle();
  }, [handleToggle]);

  return (
    <div 
      className={`${styles.item} ${todo.completed ? styles.completed : ''}`}
      role="listitem"
      aria-label={`Todo item: ${todo.text}, ${todo.completed ? 'completed' : 'not completed'}`}
      data-testid={`todo-item-${todo.id}`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleCheckboxClick}
        className={styles.checkbox}
        aria-label={`Mark "${todo.text}" as ${todo.completed ? 'not completed' : 'completed'}`}
        data-testid={`todo-checkbox-${todo.id}`}
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          className={styles.editInput}
          aria-label="Edit todo text"
          autoFocus
          data-testid={`todo-edit-input-${todo.id}`}
        />
      ) : (
        <span 
          className={styles.text}
          onDoubleClick={handleEdit}
          data-testid={`todo-text-${todo.id}`}
        >
          {todo.text}
        </span>
      )}
      
      <div className={styles.actions}>
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className={styles.actionButton}
              aria-label="Save changes"
              data-testid={`todo-save-${todo.id}`}
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className={styles.actionButton}
              aria-label="Cancel editing"
              data-testid={`todo-cancel-${todo.id}`}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleEdit}
              className={`${styles.actionButton} ${styles.editButton}`}
              aria-label={`Edit "${todo.text}"`}
              data-testid={`todo-edit-${todo.id}`}
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className={`${styles.actionButton} ${styles.deleteButton}`}
              aria-label={`Delete "${todo.text}"`}
              data-testid={`todo-delete-${todo.id}`}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
});

TodoItem.displayName = 'TodoItem';

export { TodoItem };
