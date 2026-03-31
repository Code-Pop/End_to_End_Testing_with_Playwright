<script setup lang="ts">
const { todos } = defineProps<{ todos: Todo[] }>()

const emit = defineEmits<{
  complete: [id: number],
  restore: [id: number],
}>()

const toggle = (todo: Todo) => {
  if (todo.completed) {
    emit('restore', todo.id)
  } else {
    emit('complete', todo.id)
  }
}
</script>

<template>
  <div class="todos">
    <div
      v-if="todos.length > 0"
      v-for="todo in todos"
      :key = "todo.id"
      class="todo"
      :class="[todo.completed ? 'checked' : 'unchecked']"
      @click="toggle(todo)"
      data-testid="todo"
    >
      <input
        class="checked"
        type="checkbox"
        checked
      />
      <input
        class="unchecked"
        type="checkbox"
      />
      <span class="restore">Restore</span>
      <span>{{ todo.content }}</span>
      <span class="date" :class="{ due: isDue(todo) }">{{ todo.dueDate }}</span>
    </div>
    <p v-else class="nothing">Nothing here yet.</p>
  </div>
</template>

<style scoped>
.todos {
  background-color: white;
  border: 2px solid black;
  padding: 10px;
  font-size: 18pt;
}

.todo {
  padding: 5px;
  margin-bottom: 5px;
  font-family: arial;
  display: block;
  position: relative;
}

.todo:last-child {
  margin-bottom: 0;
}

.todo input[type="checkbox"] {
  margin-right: 10px;
}

.todo:hover {
  cursor: pointer;
}

.todo.checked .checked {
  display: inline-block;
}

.todo.checked .unchecked {
  display: none;
}

.todo.checked .date {
  display: none;
}

.todo.unchecked .unchecked {
  display: inline-block;
}

.todo.unchecked .checked {
  display: none;
}

.todo.unchecked:hover .unchecked {
  display: none;
}

.todo.unchecked:hover .checked {
  display: inline-block;
}

.todo .date {
  font-size: 12pt;
  margin-left: 10px;
}

.todo .date.due {
  color: red;
}

.todo .restore {
  display: none;
  position: absolute;
  top: -3px;
  left: -3px;
  font-size: 10pt;
  color: black;
}

.todo.checked:hover .restore {
  display: inline-block;
}

.nothing {
  margin: 0;
  padding: 5px;
}
</style>