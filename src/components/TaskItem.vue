<script setup>
// 1 Error a trobar
const props = defineProps({
  task: { type: Object, required: true },
})


function toggle() {
  props.task.done = !props.task.done
}
</script>

<template>
  <li>
    <input type="checkbox" :checked="task.done" @change="toggle" />
    <span>{{ task.title }}</span>
  </li>
</template>
