import { z } from 'zod'
import { TodoSchema } from './todo'

// export interface TodosData {
//   error: null,
//   todos: Todo[],
// }

const TodosDataSchema = z.object({
  error: z.null(),
  todos: z.array(TodoSchema),
})

// export type TodosDataResponse = TodosData | { error: string }

export const TodosDataResponseSchema = z.union([
  TodosDataSchema,
  z.object({ error: z.string() }),
], { message: 'invalid response' })

export type TodosData = z.infer<typeof TodosDataSchema>
export type TodosDataResponse = z.infer<typeof TodosDataResponseSchema>

// export type MutationSuccess = { error: null }

const MutationSuccessSchema = z.object({ error: z.null() })

// export type MutationResponse = MutationSuccess | { error: string }

export const MutationResponseSchema = z.union([
  MutationSuccessSchema,
  z.object({ error: z.string() }),
], { message: 'invalid response' })

export type MutationSuccess = z.infer<typeof MutationSuccessSchema>
export type MutationResponse = z.infer<typeof MutationResponseSchema>