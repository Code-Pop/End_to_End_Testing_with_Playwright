import { today, yesterday, tomorrow } from "../utils/days"

export const todoForToday = {
  id: 1,
  content: "a todo for today",
  dueDate: today,
  completed: false,
}

export const todoForYesterday = {
  id: 2,
  content: "a todo for yesterday",
  dueDate: yesterday,
  completed: false,
}

export const todoForTomorrow = {
  id: 3,
  content: "a todo for tomorrow",
  dueDate: tomorrow,
  completed: false,
}

export const todoCompleted = {
  id: 4,
  content: "a completed todo",
  dueDate: tomorrow,
  completed: true,
}