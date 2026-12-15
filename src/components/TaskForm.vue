<script setup>
import { ref } from 'vue'
// 1 Error a trobar
const title = ref('')

const emit = defineEmits(['add-task'])

function handleSubmit() {
  if (!title.value.trim()) return
  emit('add-task', title.value)
  title.value = ''

}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <input v-model="title" placeholder="Nova tasca..." />
    <button type="submit">Afegir</button>
  </form>
</template>
