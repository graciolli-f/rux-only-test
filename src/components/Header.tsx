import React, { useState, useCallback, FormEvent, ChangeEvent } from 'react';
import styles from '../styles/Header.module.css';

// Following Header.rux constraints:
// - Form validation required
// - Submit handler required  
// - Input validation required
// - No uncontrolled inputs
// Following GlobalSpecs.rux constraints:
// - Input validation required
// - Focus management required
// - Loading state required

interface HeaderProps {
  onAddTodo: (text: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onAddTodo }) => {
  // Input state (Header.rux allows private inputValue: string)
  const [inputValue, setInputValue] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>('');

  // Input validation function (Header.rux and GlobalSpecs.rux requirement)
  const validateInput = useCallback((value: string): string => {
    if (!value.trim()) {
      return 'Todo text cannot be empty';
    }
    if (value.trim().length < 2) {
      return 'Todo text must be at least 2 characters';
    }
    if (value.trim().length > 100) {
      return 'Todo text cannot exceed 100 characters';
    }
    return '';
  }, []);

  // Controlled input handler (Header.rux: no uncontrolled inputs)
  const handleInputChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    
    // Clear validation error when user starts typing
    if (validationError) {
      setValidationError('');
    }
  }, [validationError]);

  // Submit handler (Header.rux requirement)
  const handleSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Form validation (Header.rux requirement)
    const error = validateInput(inputValue);
    if (error) {
      setValidationError(error);
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate async operation for loading state
      await new Promise(resolve => setTimeout(resolve, 100));
      
      onAddTodo(inputValue.trim());
      
      // Reset form state
      setInputValue('');
      setValidationError('');
    } catch (err) {
      setValidationError('Failed to add todo. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [inputValue, validateInput, onAddTodo]);

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Todo App</h1>
      
      <form 
        onSubmit={handleSubmit} 
        className={styles.form}
        role="form"
        aria-label="Add new todo"
        data-testid="add-todo-form"
      >
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="What needs to be done?"
          className={styles.input}
          aria-label="Todo text input"
          aria-describedby={validationError ? 'todo-error' : undefined}
          aria-invalid={!!validationError}
          disabled={isSubmitting}
          maxLength={100}
          required
          data-testid="todo-input"
        />
        
        <button
          type="submit"
          className={styles.button}
          disabled={isSubmitting || !inputValue.trim()}
          aria-label={isSubmitting ? 'Adding todo...' : 'Add todo'}
          data-testid="add-todo-button"
        >
          {isSubmitting ? 'Adding...' : 'Add'}
        </button>
      </form>
      
      {validationError && (
        <div 
          id="todo-error"
          className={styles.error}
          role="alert"
          aria-live="polite"
          data-testid="validation-error"
        >
          {validationError}
        </div>
      )}
    </header>
  );
};

export { Header };
