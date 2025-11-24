export default defineEventHandler(async (event): Promise<MutationResponse> => {
  const { id } = await readBody<{ id: number }>(event)
  try {
    db.restoreTodo(id)
    return { error: null }
  } catch {
    return { error: 'failed' }
  }
})