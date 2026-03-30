import { z } from 'zod'

// export interface Todo {
//   id: number,
//   content: string,
//   dueDate: string,
//   completed: boolean,
// }

export const TodoSchema = z.object({
  id: z.number(),
  content: z.string().trim().min(1, "Empty text field"),
  dueDate: z.iso.date({ error: "Invalid date" }),
  completed: z.boolean(),
})

// export type TodoForm = Omit<Todo, 'id' | 'completed'>

export const TodoFormSchema = TodoSchema.omit({ id: true, completed: true })

export type Todo = z.infer<typeof TodoSchema>
export type TodoForm = z.infer<typeof TodoFormSchema>