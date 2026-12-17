<script setup>
import { computed, onMounted, onBeforeUnmount, watch, ref } from 'vue'
import ReminderList from '../components/ReminderList.vue'
import ReminderHistory from '../components/ReminderHistory.vue'
import TodoViewApp from '../components/TodoViewApp.vue'
import GrowthPlant from '../components/GrowthPlant.vue'
import { useReminderStore } from '../stores/reminderStore.js'
import { formatDateCN } from '../utils.js'

const reminderStore = useReminderStore()
const WATER_GOAL = 8

function fmtDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const todayLabel = computed(() => formatDateCN(reminderStore.todayStr))

// 今日打卡进度（已确认 / 已启用）
const todayProgress = computed(() => {
  const enabled = (reminderStore.reminders || []).filter(r => r && r.enabled)
  const records = reminderStore.todayRecords || {}
  const done = enabled.filter(r => records[r.id]?.confirmed).length
  return { done, total: enabled.length, allDone: enabled.length > 0 && done >= enabled.length }
})

// 喝水记录（原生 Vue 响应式，跨午夜自动切换到新日期计数）
const waterCount = ref(0)
function syncWater() {
  waterCount.value = reminderStore.getWaterCount(reminderStore.todayStr)
}
watch(() => reminderStore.todayStr, syncWater, { immediate: true })

const waterPercent = computed(() => Math.min(100, Math.round((waterCount.value / WATER_GOAL) * 100)))

function updateWater(next) {
  const prev = waterCount.value
  const clamped = Math.max(0, Math.min(WATER_GOAL, next))
  reminderStore.setWaterCount(reminderStore.todayStr, clamped)
  waterCount.value = clamped
  if (prev < WATER_GOAL && clamped >= WATER_GOAL) {
    window.showToast?.('今日喝水目标已达成 💧')
  }
}

function onCupClick(idx) {
  updateWater(idx < waterCount.value ? idx : idx + 1)
}

// 打开打卡提醒设置弹窗（Vue 生命周期内绑定，避免经典 renderer.js 在页面未挂载时绑不到）
function openReminderSettings() {
  window.__openReminderSettings?.()
}

function dayHasClockin(records, date) {
  const day = records[fmtDate(date)]
  if (!day) return false
  return Object.values(day).some((r) => r && r.confirmed)
}

// 连续打卡天数：依赖 reminderStore.todayStr，跨午夜自动重算；今天未打卡时从昨天起算避免视觉断裂
const streak = computed(() => {
  const records = reminderStore.reminderRecords || {}
  const parts = (reminderStore.todayStr || '').split('-').map(Number)
  const cur = parts.length === 3
    ? new Date(parts[0], parts[1] - 1, parts[2])
    : new Date()
  cur.setHours(0, 0, 0, 0)
  let s = 0
  if (!dayHasClockin(records, cur)) cur.setDate(cur.getDate() - 1)
  while (dayHasClockin(records, cur)) {
    s++
    cur.setDate(cur.getDate() - 1)
  }
  return s
})

// 里程碑庆祝：连续打卡跨过 7 / 30 / 100 天时触发花瓣庆祝 + 成长苗脉冲
const MILESTONES = [7, 30, 100]
const milestoneFlash = ref(false)
let prevSeen = null
let flashTimer = null

watch(streak, (n) => {
  if (prevSeen === null) { prevSeen = n; return }
  if (n > prevSeen) {
    let hit = 0
    for (const m of MILESTONES) {
      if (prevSeen < m && n >= m) hit = m
    }
    if (hit > 0) {
      window.__celebrate?.(hit)
      milestoneFlash.value = true
      clearTimeout(flashTimer)
      flashTimer = setTimeout(() => { milestoneFlash.value = false }, 1400)
    }
  }
  prevSeen = n
})

onMounted(async () => {
  syncWater()
  try {
    await reminderStore.loadReminders()
    await reminderStore.loadRecords()
  } catch (e) { /* ignore */ }
  prevSeen = streak.value
})

onBeforeUnmount(() => {
  if (flashTimer) clearTimeout(flashTimer)
})
</script>

<template>
  <div class="clockin-view-content">
    <div class="clockin-header-row">
      <div class="clockin-header-left">
        <div class="clockin-today-label">{{ todayLabel }}</div>
        <span
          v-if="todayProgress.total > 0"
          class="clockin-progress-pill"
          :class="{ done: todayProgress.allDone }"
        >
          {{ todayProgress.allDone ? '今日已全勤 ✓' : `已打卡 ${todayProgress.done}/${todayProgress.total}` }}
        </span>
      </div>
      <button id="clockin-settings-btn" class="clockin-settings-btn" title="提醒设置" aria-label="提醒设置" @click="openReminderSettings">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
      </button>
    </div>

    <div class="growth-card" :class="{ 'milestone-flash': milestoneFlash }">
      <GrowthPlant :streak="streak" />
    </div>

    <ReminderList />

    <div class="water-tracker">
      <div class="water-header">
        <span class="water-title">💧 喝水记录</span>
        <span class="water-count">{{ waterCount }}/{{ WATER_GOAL }} 杯</span>
      </div>
      <div class="water-progress-bar">
        <div class="water-progress-fill" :style="{ width: waterPercent + '%' }"></div>
      </div>
      <div class="water-cups">
        <button
          v-for="i in WATER_GOAL"
          :key="i"
          type="button"
          class="water-cup"
          :class="{ filled: (i - 1) < waterCount }"
          :aria-label="`第 ${i} 杯水`"
          @click="onCupClick(i - 1)"
        >💧</button>
      </div>
      <div class="water-actions">
        <button type="button" class="water-btn water-minus" :disabled="waterCount <= 0" aria-label="减少一杯" @click="updateWater(waterCount - 1)">−</button>
        <button type="button" class="water-btn water-plus" :disabled="waterCount >= WATER_GOAL" aria-label="增加一杯" @click="updateWater(waterCount + 1)">+</button>
      </div>
      <div v-if="waterCount >= WATER_GOAL" class="water-goal-reached">🎉 今日喝水目标已达成！</div>
    </div>

    <div class="clockin-history-section">
      <div class="clockin-history-title">最近 7 天打卡记录</div>
      <ReminderHistory />
    </div>

    <div class="todo-section clockin-todo-section">
      <TodoViewApp />
    </div>
  </div>
</template>

<style scoped>
.clockin-header-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  min-width: 0;
}
.clockin-progress-pill {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}
.clockin-progress-pill.done {
  background: color-mix(in srgb, var(--work) 16%, transparent);
  color: var(--work);
}
.water-cup {
  background: transparent;
  border: none;
  padding: 2px 4px;
  line-height: 1;
}
.clockin-todo-section {
  margin-top: 16px;
}
</style>
