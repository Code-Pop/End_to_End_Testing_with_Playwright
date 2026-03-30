import { DateTime } from 'luxon'

const now = DateTime.now()
export const today = now.toISODate()
export const tomorrow = now.plus(1000 * 60 * 60 * 24).toISODate()
export const yesterday = now.minus(1000 * 60 * 60 * 24).toISODate()