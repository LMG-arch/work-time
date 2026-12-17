<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { useTodoStore } from '../stores/todoStore.js'
import TodoItem from './TodoItem.vue'

const todoStore = useTodoStore()

const props = defineProps({ selectedDate: { type: String, default: null } })
const overrideDate = ref(null)
const refreshTick = ref(0)

const activeDate = computed(() => props.selectedDate || overrideDate.value)

const todos = computed(() => {
  refreshTick.value
  const ds = activeDate.value
  if (!ds) return []
  const d = new Date(ds + 'T00:00:00')
  const weekday = d.getDay()
  return (todoStore.todos || []).filter(t => {
    if (!t || t.deleted) return false
    if (t.type === 'once') return t.date === ds
    if (t.type === 'weekly') return (t.weekdays || []).includes(weekday)
    return false
  })
})

const refreshTodoListFn = (dateStr) => {
  if (dateStr) overrideDate.value = dateStr
  todoStore.refreshFromWindow()
  refreshTick.value++
}
window.__refreshTodoList = refreshTodoListFn
onBeforeUnmount(() => {
  if (window.__refreshTodoList === refreshTodoListFn) delete window.__refreshTodoList
})

function onRefresh() {
  todoStore.refreshFromWindow()
  refreshTick.value++
}
</script>

<template>
  <div>
    <div v-if="todos.length === 0" class="todo-empty">暂无待办</div>
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      :dateStr="activeDate || ''"
      @refresh="onRefresh"
    />
  </div>
</template>

<style scoped>
.todo-empty { text-align:center; color:var(--text3, #999); padding:14px 0; font-size:13px; }
</style>
