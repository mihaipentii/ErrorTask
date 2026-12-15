import { ref, computed } from 'vue'

export function useTaskFilters(tasks) {
  const filter = ref('all') // 'all' | 'pending' | 'done'

  const filteredTasks = computed(() => {
    return tasks.value.filter((task) => {
      if (filter.value === 'pending') return !task.done
      if (filter.value === 'done') return task.done
      return true
    })
  })

  const pendingCount = computed(() => {
    return tasks.value.filter((task) => !task.done).length
  })

  return { filter, filteredTasks, pendingCount }
}
