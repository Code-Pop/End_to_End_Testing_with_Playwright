export default defineEventHandler(async (event): Promise<TodosDataResponse> => {
  try {
    const todos = db.getActiveTodos()
    return { error: null, todos }
  } catch {
    return { error: 'failed' }
  }
})