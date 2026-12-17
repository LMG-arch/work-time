<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { useTodoStore } from '../stores/todoStore.js'
import { useReminderStore } from '../stores/reminderStore.js'
import TodoItem from './TodoItem.vue'
import EmptyIllustration from './EmptyIllustration.vue'

const todoStore = useTodoStore()
const reminderStore = useReminderStore()

const filter = ref('all')
const refreshTick = ref(0)

const refreshTodoViewFn = () => {
  todoStore.refreshFromWindow()
  refreshTick.value++
}
window.__refreshTodoView = refreshTodoViewFn
onBeforeUnmount(() => {
  if (window.__refreshTodoView === refreshTodoViewFn) {
    window.__refreshTodoView = () => todoStore.refreshFromWindow()
  }
})

const onceTodos = computed(() => {
  refreshTick.value
  return todoStore.todos.filter(t => {
    if (t.type !== 'once') return false
    if (t.deleted) return false
    if (filter.value === 'all') return true
    if (filter.value === 'done') return !!t.done
    return !t.done
  }).sort((a, b) => (a.date || '').localeCompare(b.date || ''))
})

const weeklyTodos = computed(() => {
  refreshTick.value
  return todoStore.todos.filter(t => t.type === 'weekly' && !t.deleted)
})

const todayStr = computed(() => reminderStore.todayStr)

function filterBy(key) { filter.value = key }
function onItemRefresh() { refreshTick.value++; todoStore.refreshFromWindow() }
function openAdd() { window.__openTodoModal?.() }
</script>

<template>
  <div>
    <div class="todo-header-row">
      <span class="todo-title">待办</span>
      <button class="todo-add-btn" @click="openAdd">+ 添加待办</button>
    </div>
    <div class="todo-filter-bar">
      <span class="todo-filter-tab" :class="{ active: filter === 'all' }" @click="filterBy('all')">全部</span>
      <span class="todo-filter-tab" :class="{ active: filter === 'undone' }" @click="filterBy('undone')">未完成</span>
      <span class="todo-filter-tab" :class="{ active: filter === 'done' }" @click="filterBy('done')">已完成</span>
    </div>
    <div v-if="onceTodos.length === 0 && weeklyTodos.length === 0" class="empty-tip"><EmptyIllustration variant="sprout" label="暂无待办事项" :size="96" /></div>
    <div class="todo-view-list" v-else>
      <template v-if="onceTodos.length > 0">
        <div class="todo-group-title">指定日期</div>
        <TodoItem
          v-for="todo in onceTodos"
          :key="todo.id"
          :todo="todo"
          :dateStr="todo.date"
          :showDate="true"
          @refresh="onItemRefresh"
        />
      </template>
      <template v-if="weeklyTodos.length > 0">
        <div class="todo-group-title">每周重复</div>
        <TodoItem
          v-for="todo in weeklyTodos"
          :key="todo.id"
          :todo="todo"
          :dateStr="todayStr"
          :showDate="true"
          @refresh="onItemRefresh"
        />
      </template>
    </div>
  </div>
</template>

<style scoped>
.todo-filter-bar { display:flex; gap:4px; margin-bottom:12px; padding:3px; background:var(--hover, rgba(0,0,0,0.05)); border:1px solid var(--border, #e0e0e0); border-radius:10px; }
.todo-filter-tab { flex:1; text-align:center; padding:6px 0; font-size:12px; cursor:pointer; color:var(--text2, #666); border-radius:7px; transition:all 0.18s ease; font-weight:500; }
.todo-filter-tab.active { background:var(--accent, #333); color:#fff; font-weight:600; box-shadow:0 2px 8px color-mix(in srgb, var(--accent) 30%, transparent); }
.empty-tip { text-align:center; color:var(--text3, #999); padding:24px 0; font-size:13px; }
.todo-group-title { font-size:12px; font-weight:600; color:var(--text2, #666); padding:10px 2px 6px; letter-spacing:0.8px; }
</style>
