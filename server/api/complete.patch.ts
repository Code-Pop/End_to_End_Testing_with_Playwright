import { z } from 'zod'

const BodySchema = z.object({ id: z.number() })

export default defineEventHandler(async (event): Promise<MutationResponse> => {
  const { error, data } = BodySchema.safeParse(await readBody(event))
  
  if (error === undefined) {
    try {
      db.completeTodo(data.id)
      return { error: null }
    } catch {
      return { error: 'failed' }
    }
  } else {
    return { error: 'invalid input' }
  }
})