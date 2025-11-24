export const sortTodos = (todos: Todo[]) => {
  return todos.sort((a, b) => {
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  })
}