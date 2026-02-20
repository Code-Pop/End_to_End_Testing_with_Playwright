<script setup lang="ts">
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'

const { data, isPending, isError } = useQuery({
  queryKey: ['todos', 'active'],
  queryFn: getActiveTodos,
})

const queryClient = useQueryClient()

const { mutate: completeTodoMutate } = useMutation({
  mutationFn: completeTodo,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] })
  },
})
</script>

<template>
  <div v-if="isPending">Loading ...</div>
  <div v-else-if="isError">Something's wrong.</div>
  <TodoList
    v-else-if="data"
    :todos="data.todos.filter((todo) => isDue(todo))"
    @complete="completeTodoMutate"
  />
</template>