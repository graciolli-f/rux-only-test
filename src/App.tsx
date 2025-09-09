import React, { useState, useCallback, ErrorInfo, Component, ReactNode } from 'react';
import { Header } from './components/Header';
import { TodoList } from './components/TodoList';
import { Todo, TodoFilter } from './types/Todo';
import styles from './styles/App.module.css';

// Following App.rux constraints:
// - State management required
// - Error boundary required
// - No direct mutations
// Following GlobalSpecs.rux constraints:
// - Error boundary required
// - Loading state required
// - Empty state required

// Error Boundary Component (GlobalSpecs.rux and App.rux requirement)
interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.error} role="alert" data-testid="error-boundary">
          <h2>Something went wrong</h2>
          <p>Please refresh the page and try again.</p>
          <details>
            <summary>Error details</summary>
            <pre>{this.state.error?.message}</pre>
          </details>
        </div>
      );
    }

    return this.props.children;
  }
}

// Main App Component
const App: React.FC = () => {
  // Application state (App.rux state requirements)
  const [todos, setTodos] = useState<Todo[]>([]);
  const [nextId, setNextId] = useState<number>(1);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Add todo function (App.rux interface requirement)
  const addTodo = useCallback((text: string) => {
    setIsLoading(true);
    
    // No direct mutations (App.rux constraint) - create new objects
    const newTodo: Todo = {
      id: nextId,
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
    };

    // Immutable update
    setTodos(prevTodos => [...prevTodos, newTodo]);
    setNextId(prevId => prevId + 1);
    
    setTimeout(() => setIsLoading(false), 100);
  }, [nextId]);

  // Toggle todo function (App.rux interface requirement)
  const toggleTodo = useCallback((id: number) => {
    // No direct mutations (App.rux constraint)
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }, []);

  // Delete todo function (App.rux interface requirement)
  const deleteTodo = useCallback((id: number) => {
    // No direct mutations (App.rux constraint)
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, []);

  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  return (
    <ErrorBoundary>
      <div className={styles.app} data-testid="app">
        <div className={styles.container}>
          <Header onAddTodo={addTodo} />
          
          {isLoading && (
            <div 
              className={styles.loading}
              role="status"
              aria-live="polite"
              data-testid="loading-state"
            >
              Loading...
            </div>
          )}
          
          <main role="main">
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          </main>
          
          {todos.length > 0 && (
            <footer role="contentinfo" className={styles.footer}>
              <div className={styles.filterButtons}>
                <button
                  onClick={() => setFilter('all')}
                  className={`${styles.filterButton} ${filter === 'all' ? styles.active : ''}`}
                  aria-pressed={filter === 'all'}
                  data-testid="filter-all"
                >
                  All ({todos.length})
                </button>
                <button
                  onClick={() => setFilter('active')}
                  className={`${styles.filterButton} ${filter === 'active' ? styles.active : ''}`}
                  aria-pressed={filter === 'active'}
                  data-testid="filter-active"
                >
                  Active ({todos.filter(t => !t.completed).length})
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`${styles.filterButton} ${filter === 'completed' ? styles.active : ''}`}
                  aria-pressed={filter === 'completed'}
                  data-testid="filter-completed"
                >
                  Completed ({todos.filter(t => t.completed).length})
                </button>
              </div>
            </footer>
          )}
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default App;
