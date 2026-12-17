<script setup>
import { ref } from 'vue'
import { DialogRoot, DialogPortal, DialogOverlay, DialogContent, DialogTitle, DialogClose } from 'reka-ui'
import { useReminderStore } from '../stores/reminderStore.js'

const reminderStore = useReminderStore()

const visible = ref(false)
const items = ref([])

window.__openReminderSettings = () => {
  items.value = (reminderStore.reminders || []).map(r => ({
    id: r.id,
    label: r.label,
    time: r.time,
    enabled: r.enabled,
    sound: r.sound !== false,
    vibrate: r.vibrate !== false,
  }))
  visible.value = true
}
window.__closeReminderSettings = () => { visible.value = false }

async function save() {
  const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/
  for (const item of items.value) {
    if (!TIME_RE.test(String(item.time || '').trim())) {
      window.showToast?.(`「${item.label?.trim() || '打卡'}」的提醒时间格式无效，请填写 HH:MM`)
      return
    }
  }
  const updated = items.value.map(i => ({
    id: i.id,
    label: i.label.trim() || '打卡',
    time: String(i.time).trim(),
    enabled: i.enabled,
    sound: i.sound,
    vibrate: i.vibrate,
  }))
  window.allReminders = updated
  await window.calendarAPI.saveReminders(updated)
  reminderStore.refreshFromWindow()
  visible.value = false
  if (typeof window.scheduleReminderNotifications === 'function') window.scheduleReminderNotifications()
  if (typeof window.scheduleTodoReminders === 'function') window.scheduleTodoReminders()
  window.showToast?.('提醒设置已保存')
}

async function sendTest() {
  if (typeof window.sendTestNotification === 'function') {
    await window.sendTestNotification()
  }
}
</script>

<template>
  <DialogRoot v-model:open="visible" @update:open="v => visible = v">
    <DialogPortal>
      <DialogOverlay class="dialog-overlay" />
      <DialogContent class="dialog-content" @interact-outside="visible = false">
        <DialogTitle class="dialog-title">打卡提醒设置</DialogTitle>
        <div class="reminder-settings-list">
          <div v-for="item in items" :key="item.id" class="reminder-setting-item">
            <input type="time" v-model="item.time" class="setting-time-input">
            <input type="text" v-model="item.label" class="setting-label-input" maxlength="10" placeholder="提醒名称">
            <div class="setting-controls">
              <label class="setting-flag" title="声音">
                <input type="checkbox" v-model="item.sound">
                <span>🔔</span>
              </label>
              <label class="setting-flag" title="震动">
                <input type="checkbox" v-model="item.vibrate">
                <span>📳</span>
              </label>
              <label class="toggle-switch">
                <input type="checkbox" v-model="item.enabled">
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>
        <div class="modal-actions">
          <button class="modal-btn test-btn" @click="sendTest">测试通知</button>
          <DialogClose class="modal-btn cancel">取消</DialogClose>
          <button class="modal-btn confirm" @click="save">保存</button>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

<style scoped>
.reminder-settings-list { max-height: 400px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
.reminder-setting-item { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border: 1px solid var(--border, #e0e0e0); border-radius: 12px; background: var(--hover, rgba(0,0,0,0.03)); flex-wrap: wrap; }
.setting-time-input { width: 92px; padding: 5px 8px; border: 1px solid var(--border, #e0e0e0); border-radius: 8px; font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; background: var(--card, #fff); color: var(--text, #333); }
.setting-label-input { flex: 1; min-width: 84px; padding: 5px 10px; border: 1px solid var(--border, #e0e0e0); border-radius: 8px; font-size: 13px; background: var(--card, #fff); color: var(--text, #333); }
.setting-controls { display: flex; gap: 8px; align-items: center; }
.setting-flag { font-size: 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 3px; color: var(--text2); user-select: none; }
.setting-flag input { width: 13px; height: 13px; accent-color: var(--accent); }
.test-btn { margin-right: auto; background: color-mix(in srgb, var(--accent) 14%, transparent); color: var(--accent); border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent); }
</style>
