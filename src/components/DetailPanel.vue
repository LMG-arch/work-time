<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'
import { useCalendarStore } from '../stores/calendarStore.js'
import { formatDateCN } from '../utils.js'
import StatusButtons from './StatusButtons.vue'
import ColorPicker from './ColorPicker.vue'
import TagEditor from './TagEditor.vue'
import NoteEditor from './NoteEditor.vue'
import TodoListApp from './TodoListApp.vue'

const calendarStore = useCalendarStore()

const props = defineProps({
  selectedDate: { type: String, default: null }
})

const dayData = ref({})

// Support both prop-driven (Vue CalendarView) and bridge-driven (traditional view)
const selectedDate = ref(props.selectedDate)

function updateData() {
  if (!selectedDate.value) { dayData.value = {}; return }
  dayData.value = calendarStore.getDayData(selectedDate.value)
}

function openAddTodo() { window.__openTodoModal?.() }

// Bridge mode: traditional view calls this to set the date
const detailPanelFn = (dateStr) => {
  selectedDate.value = dateStr
  updateData()
}
window.__vueDetailPanel = detailPanelFn
onBeforeUnmount(() => {
  if (window.__vueDetailPanel === detailPanelFn) delete window.__vueDetailPanel
})

// Prop mode: CalendarView passes selectedDate directly（含 null = 收起面板）
watch(() => props.selectedDate, (newVal) => {
  selectedDate.value = newVal
  if (newVal) updateData()
}, { immediate: true })

watch(selectedDate, updateData)
</script>

<template>
  <transition name="detail-slide">
    <div v-if="selectedDate" class="detail-card">
      <div id="detail-date" class="detail-date">{{ formatDateCN(selectedDate) }}</div>
      <StatusButtons :selectedDate="selectedDate" :currentStatus="dayData?.status" @update="updateData" />
      <ColorPicker :selectedDate="selectedDate" :currentColor="dayData?.color || ''" @update="updateData" />
      <TagEditor :selectedDate="selectedDate" :tags="dayData?.tags || []" @update="updateData" />
      <NoteEditor :selectedDate="selectedDate" :note="dayData?.note || ''" @update="updateData" />
      <div class="todo-section">
        <div class="todo-header-row">
          <span class="todo-title">当日待办</span>
          <button class="todo-add-btn" @click="openAddTodo">+ 添加</button>
        </div>
        <TodoListApp :selectedDate="selectedDate" />
      </div>
    </div>
  </transition>
</template>

<style scoped>
.detail-card {
  margin-top: 10px;
  padding: 14px;
  border-radius: 16px;
  background: color-mix(in srgb, var(--card) 78%, transparent);
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-md);
}
.detail-slide-enter-active,
.detail-slide-leave-active {
  transition: opacity 0.24s ease, transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}
.detail-slide-enter-from,
.detail-slide-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>