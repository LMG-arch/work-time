<script setup>
import { ref } from 'vue'
import { useCalendarStore } from '../stores/calendarStore.js'

const props = defineProps({ selectedDate: String, tags: { type: Array, default: () => [] } })
const emit = defineEmits(['update'])
const tagInput = ref('')
const calendarStore = useCalendarStore()

const MAX_TAGS = 8
const QUICK_TAGS = ['加班','迟到','早退','会议','培训','请假','远程','外勤']

async function addTag(tag) {
  const trimmed = (tag || tagInput.value).trim()
  if (!trimmed) { tagInput.value = ''; return }
  if (props.tags.includes(trimmed)) { tagInput.value = ''; return }
  if (props.tags.length >= MAX_TAGS) {
    window.showToast?.(`最多添加 ${MAX_TAGS} 个标签`)
    return
  }
  const newTags = [...props.tags, trimmed]
  await saveTags(newTags)
  tagInput.value = ''
}
async function toggleQuickTag(qt) {
  if (props.tags.includes(qt)) {
    await removeTag(qt)
  } else {
    await addTag(qt)
  }
}
async function removeTag(tag) {
  await saveTags(props.tags.filter(t => t !== tag))
}
async function saveTags(newTags) {
  const d = calendarStore.getDayData(props.selectedDate)
  await calendarStore.saveDayData(props.selectedDate, d.status || '', d.note || '', newTags, d.color || '')
  emit('update')
  window.renderCalendar?.()
  window.__refreshCalendarGrid?.()
}
</script>

<template>
  <div class="tag-section">
    <div class="tag-list">
      <span v-for="t in tags" :key="t" class="tag-item">{{ t }}<span class="tag-remove" @click="removeTag(t)">&times;</span></span>
    </div>
    <div class="tag-input-row">
      <input id="tag-input" v-model="tagInput" type="text" placeholder="添加标签，回车确认" maxlength="10" @keydown.enter="addTag()">
      <button type="button" class="tag-add-btn" @click="addTag()">+</button>
    </div>
    <div class="tag-quick">
      <span
        v-for="qt in QUICK_TAGS"
        :key="qt"
        class="quick-tag"
        :class="{ active: tags.includes(qt) }"
        @click="toggleQuickTag(qt)"
      >{{ qt }}</span>
    </div>
  </div>
</template>
