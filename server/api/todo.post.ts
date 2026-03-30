export default defineEventHandler(async (event): Promise<MutationResponse> => {
  const { error, data: formData } = TodoFormSchema.safeParse(await readBody(event))
  
  if (error === undefined) {
    try {
      db.addTodo(formData)
      return { error: null }
    } catch {
      return { error: 'failed' }
    }
  } else {
    return { error: 'invalid input' }
  }
})