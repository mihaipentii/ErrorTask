import { ref, computed } from 'vue'
// 1 Error a trobar
export function useTaskFilters(tasks) {
  const filter = ref('all') // 'all' | 'pending' | 'done'

  
  const filteredTasks = tasks.value.filter((task) => {
    return task.volume.filter((task) => {
      if (filter.value === 'pending') return !task.done
      if (filter.value === 'done') return task.done
      return true
    })
  })

  
  const pendingCount = computed(() => {
    return tasks.value.filter((t) => !t.done).length
  
  })

  return { filter, filteredTasks, pendingCount }
}
