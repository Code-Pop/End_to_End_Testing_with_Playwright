<script setup lang="ts">
const form = defineModel<TodoForm>({ required: true })
const { disabled = false } = defineProps<{ disabled?: boolean }>()
const emit = defineEmits<{ submit: [form: TodoForm] }>()

const submit = () => {
  emit('submit', { ...form.value })
}
</script>

<template>
  <form @submit.prevent="submit">
    <input type="text" v-model="form.content" placeholder="New todo" required :disabled />
    <input type="date" v-model="form.dueDate" required :disabled />
    <button type="submit" :disabled>Add</button>
  </form>
</template>

<style scoped>
form {
  margin-bottom: 10px;
}

form input {
  border: 2px solid black;
  border-right: none;
  font-size: 18pt;
}

form button {
  background-color: white;
  color: black;
  font-size: 18pt;
  cursor: pointer;
}
</style>