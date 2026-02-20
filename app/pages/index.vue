<script setup lang="ts">
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'

const { data, isPending, isError } = useQuery({
  queryKey: ['todos', 'active'],
  queryFn: getActiveTodos,
})

const form = ref({ content: '', dueDate: '' })

const queryClient = useQueryClient()

const { mutate: addTodoMutate, isPending: isAddTodoPending } = useMutation({
  mutationFn: addTodo,
  onMutate: async (variables) => {
    await queryClient.cancelQueries({ queryKey: ['todos', 'active'] })
    queryClient.setQueryData<TodosData>(['todos', 'active'], (currData) => {
      if (currData) {
        const currTodos = currData.todos
        const newTodo = { ...variables, completed: false, id: 0 }
        const newTodos = sortTodos([...currTodos, newTodo])
        return { ...currData, todos: newTodos }
      }
    })
  },
  onSettled: (_, error) => {
    if (!error) {
      form.value = { content: '', dueDate: '' }
    }
    queryClient.invalidateQueries({ queryKey: ['todos'] })
  },
})

const { mutate: completeTodoMutate } = useMutation({
  mutationFn: completeTodo,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] })
  },
})
</script>

<template>
  <TodoForm
    v-model="form"
    @submit="addTodoMutate"
    :disabled="isAddTodoPending"
  />
  <div v-if="isPending">Loading ...</div>
  <div v-else-if="isError">Something's wrong.</div>
  <TodoList
    v-else-if="data"
    :todos="data.todos"
    @complete="completeTodoMutate"
  />
</template>