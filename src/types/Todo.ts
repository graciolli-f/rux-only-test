// Todo type definitions
// Follows Todo.rux constraints: readonly types, no any types

export interface Todo {
  readonly id: number;
  readonly text: string;
  readonly completed: boolean;
  readonly createdAt: Date;
}

export type TodoFilter = 'all' | 'active' | 'completed';

// Export for use in components
export type { Todo };
