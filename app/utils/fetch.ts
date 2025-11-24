export const getActiveTodos = async (): Promise<TodosData> => {
  const data = await $fetch<TodosDataResponse>('/api/todos-active')
  if (typeof data !== 'object') {
    throw new Error('invalid response')
  }
  if (data.error !== null) {
    throw new Error(data.error)
  }
  return data
}

export const getCompletedTodos = async (): Promise<TodosData> => {
  const data =  await $fetch<TodosDataResponse>('/api/todos-completed')
  if (typeof data !== 'object') {
    throw new Error('invalid response')
  }
  if (data.error !== null) {
    throw new Error(data.error)
  }
  return data
}

export const completeTodo = async (id: number): Promise<MutationSuccess> => {
  const data = await $fetch<MutationResponse>('/api/complete', { method: 'PATCH', body: { id } })
  if (typeof data !== 'object') {
    throw new Error('invalid response')
  }
  if (data.error !== null) {
    throw new Error(data.error)
  }
  return data
}

export const restoreTodo = async (id: number): Promise<MutationSuccess> => {
  const data = await $fetch<MutationResponse>('/api/restore', { method: 'PATCH', body: { id } })
  if (typeof data !== 'object') {
    throw new Error('invalid response')
  }
  if (data.error !== null) {
    throw new Error(data.error)
  }
  return data
}

export const addTodo = async (form: TodoForm): Promise<MutationSuccess> => {
  const data = await $fetch<MutationResponse>('/api/todo', {
    method: 'POST',
    body: {
      content: form.content,
      dueDate: form.dueDate,
    },
  })
  if (typeof data !== 'object') {
    throw new Error('invalid response')
  }
  if (data.error !== null) {
    throw new Error(data.error)
  }
  return data
}