<script setup>
import { ref, watch } from 'vue'
const props = defineProps({
  title: { type: String, required: true },
  collapsible: { type: Boolean, default: false },
})

// 折叠状态持久化：按标题记忆，避免每次打开设置页都要手动收起
const STORAGE_KEY = 'settings-section-' + props.title

function loadOpen() {
  try {
    const v = window.__storage?.get(STORAGE_KEY)
    if (typeof v === 'boolean') return v
  } catch (e) { console.debug('[SettingsSection] load failed:', e.message) }
  return false // 默认折叠，减少首屏滚动负担
}

const open = ref(loadOpen())

watch(open, (v) => {
  try { window.__storage?.set(STORAGE_KEY, v) } catch (e) { console.debug('[SettingsSection] save failed:', e.message) }
})
</script>

<template>
  <div class="settings-group" data-tilt data-tilt-max="5" data-tilt-lift="3">
    <div
      v-if="collapsible"
      class="settings-group-title settings-collapsible"
      :class="{ collapsed: !open }"
      @click="open = !open"
    >
      <span>{{ title }}</span>
      <svg class="collapse-arrow" :class="{ open }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="6 9 12 15 18 9"/>
      </svg>
    </div>
    <div v-else class="settings-group-title">{{ title }}</div>
    <div v-show="!collapsible || open" class="settings-group-body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.settings-group {
  background: var(--card, #fff);
  border: 1px solid var(--border, #e0e0e0);
  border-radius: 14px;
  padding: 15px 16px;
  margin-bottom: 12px;
}
.settings-group-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text2, #666);
  margin-bottom: 12px;
  letter-spacing: 0.6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.settings-group-title.collapsed {
  margin-bottom: 0;
}
.settings-collapsible {
  cursor: pointer;
  user-select: none;
}
.collapse-arrow {
  width: 16px;
  height: 16px;
  color: var(--text3, #999);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s;
  flex-shrink: 0;
}
.collapse-arrow.open {
  transform: rotate(180deg);
  color: var(--accent);
}
</style>