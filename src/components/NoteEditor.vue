<script setup>
import { ref, computed, watch } from 'vue'
import { useCalendarStore } from '../stores/calendarStore.js'

const props = defineProps({ selectedDate: String, note: String })
const emit = defineEmits(['update'])
const calendarStore = useCalendarStore()
const noteText = ref(props.note || '')

const isDirty = computed(() => noteText.value !== (props.note || ''))

watch(() => props.note, (v) => { noteText.value = v || '' })
watch(() => props.selectedDate, () => { noteText.value = props.note || '' })

async function saveNote() {
  const d = calendarStore.getDayData(props.selectedDate)
  await calendarStore.saveDayData(props.selectedDate, d.status || '', noteText.value, d.tags || [], d.color || '')
  emit('update')
  window.renderCalendar?.()
  window.__refreshCalendarGrid?.()
  window.showToast?.('备注已保存')
}

function onKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault()
    saveNote()
  }
}
</script>

<template>
  <div class="note-wrapper">
    <div class="note-section">
      <textarea
        id="note-input"
        v-model="noteText"
        placeholder="备注今天做了什么...（Ctrl+S 快捷保存）"
        maxlength="500"
        rows="3"
        @keydown="onKeydown"
      ></textarea>
      <button class="save-btn" :class="{ dirty: isDirty }" @click="saveNote">
        {{ isDirty ? '保存' : '已存' }}
      </button>
    </div>
    <div class="note-meta">
      <span v-if="isDirty" class="note-dirty-dot">● 未保存更改</span>
      <span v-else class="note-saved-hint">支持 Ctrl+S 快捷保存</span>
      <span class="note-counter">{{ noteText.length }}/500</span>
    </div>
  </div>
</template>

<style scoped>
.note-wrapper { margin-bottom: 10px; }
.note-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
  padding: 0 2px;
  font-size: 11px;
  color: var(--text3);
}
.note-dirty-dot { color: var(--trip, #ff9800); font-weight: 500; }
.note-counter { font-variant-numeric: tabular-nums; }
.save-btn.dirty {
  box-shadow: 0 3px 10px color-mix(in srgb, var(--accent) 36%, transparent);
}
</style>
