<script setup>
import { ref, provide } from 'vue'
import { useTaskFilters } from './composables/useTaskFilters'
import TaskHeader from './components/TaskHeader.vue'
import TaskForm from './components/TaskForm.vue'
import TaskItem from './components/TaskItem.vue'
// 1 Error a trobar
const tasks = ref([
  { id: 1, title: 'Repassar reactivitat', done: true },
  { id: 2, title: 'Entendre composables', done: false },
])

const currentUser = ref('Anna')

provide('user', currentUser)

const { filter, filteredTasks, pendingCount } = useTaskFilters(tasks)

function addTask(title) {
  tasks.value.push({ id: Date.now(), title, done: false })
}

function toggleTask(id) {
  const found = tasks.value.find((t) => t.id === id)
  if (found) found.done = !found.done
}
</script>

<template>
  <main class="container">
    <TaskHeader :pending="pendingCount" @change-user="currentUser = $event" />
    <TaskForm @add-task="addTask" />

    <div class="filters">
      <button @click="filter = 'all'">Totes</button>
      <button @click="filter = 'pending'">Pendents</button>
      <button @click="filter = 'done'">Fetes</button>
    </div>

    <ul>
      <TaskItem
        v-for="task in filteredTasks"
        :key="task.id"
        :task="task"
      />
    </ul>
  </main>
</template>

