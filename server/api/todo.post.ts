export default defineEventHandler(async (event): Promise<MutationResponse> => {
  const formData = await readBody<TodoForm>(event)
  try {
    db.addTodo(formData)
    return { error: null }
  } catch {
    return { error: 'failed' }
  }
})