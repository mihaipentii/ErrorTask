<script setup>
import { inject } from 'vue'
// 1 Error a trobar
defineProps({
  pending: Number,
})
defineEmits(['change-user'])


const user = inject('user')
</script>

<template>
  <header>
    <h2>Tasques de: {{ user }}</h2>
    <p>Pendents: {{ pending }}</p>
    <button @click="$emit('change-user', 'Marc')">Canviar a Marc</button>
  </header>
</template>
