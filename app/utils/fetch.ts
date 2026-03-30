export const getActiveTodos = async (): Promise<TodosData> => {
  const data = TodosDataResponseSchema.parse(
    await $fetch('/api/todos-active')
  )
  if (data.error !== null) {
    throw new Error(data.error)
  }
  return data
}

export const getCompletedTodos = async (): Promise<TodosData> => {
  const data =  TodosDataResponseSchema.parse(
    await $fetch('/api/todos-completed')
  )
  if (data.error !== null) {
    throw new Error(data.error)
  }
  return data
}

export const completeTodo = async (id: number): Promise<MutationSuccess> => {
  const data = MutationResponseSchema.parse(
    await $fetch('/api/complete', { method: 'PATCH', body: { id } })
  )
  if (data.error !== null) {
    throw new Error(data.error)
  }
  return data
}

export const restoreTodo = async (id: number): Promise<MutationSuccess> => {
  const data = MutationResponseSchema.parse(
    await $fetch('/api/restore', { method: 'PATCH', body: { id } })
  )
  if (data.error !== null) {
    throw new Error(data.error)
  }
  return data
}

export const addTodo = async (form: TodoForm): Promise<MutationSuccess> => {
  const data = MutationResponseSchema.parse(
    await $fetch('/api/todo', {
      method: 'POST',
      body: {
        content: form.content,
        dueDate: form.dueDate,
      },
    })
  )
  if (data.error !== null) {
    throw new Error(data.error)
  }
  return data
}