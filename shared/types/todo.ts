export interface Todo {
  id: number,
  content: string,
  dueDate: string,
  completed: boolean,
}

export type TodoForm = Omit<Todo, 'id' | 'completed'>