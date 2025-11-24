import type { Todo } from './todo'

export interface TodosData {
  error: null,
  todos: Todo[],
}

export type TodosDataResponse = TodosData | { error: string }
export type MutationSuccess = { error: null }
export type MutationResponse = MutationSuccess | { error: string }