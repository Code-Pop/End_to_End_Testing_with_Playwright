<script setup lang="ts">
const form = defineModel<TodoForm>({ required: true })
const { disabled = false } = defineProps<{ disabled?: boolean }>()
const emit = defineEmits<{ submit: [form: TodoForm] }>()
const formErrors = ref<string[]>([])

const submit = () => {
  const { error, data } = TodoFormSchema.safeParse(form.value)

  if (error === undefined) {
    formErrors.value = []
    emit('submit', data)
  } else {
    formErrors.value = error.issues.map(issue => issue.message)
  }
}
</script>

<template>
  <form @submit.prevent="submit">
    <input type="text" v-model="form.content" placeholder="New todo" :disabled />
    <input type="date" v-model="form.dueDate" data-testid="due-date-input" :disabled />
    <button type="submit" :disabled>Add</button>
  </form>
  <p v-for="err in formErrors" data-testid="form-error">{{ err }}</p>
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