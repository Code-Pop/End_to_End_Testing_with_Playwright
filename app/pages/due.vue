<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'

const { data, isPending, isError } = useQuery({
  queryKey: ['todos', 'active'],
  queryFn: getActiveTodos,
})
</script>

<template>
  <div v-if="isPending">Loading ...</div>
  <div v-else-if="isError">Something's wrong.</div>
  <TodoList
    v-else-if="data"
    :todos="data.todos.filter((todo) => isDue(todo))"
  />
</template>