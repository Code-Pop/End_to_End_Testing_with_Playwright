import { DateTime } from 'luxon'

export const isDue = (todo: Todo) => {
  const today = DateTime.now().startOf('day')
  const dueDate = DateTime.fromISO(todo.dueDate)
  return dueDate <= today
}