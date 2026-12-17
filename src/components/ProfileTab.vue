<script setup>
import { ref, computed, onMounted } from 'vue'
import EmptyIllustration from './EmptyIllustration.vue'
import { sanitizeUrl } from '../utils.js'

const nickname = ref('')
const displayId = ref('')
const avatar = ref('')
const userId = ref('')
const editNickname = ref('')
const loading = ref(false)
const saving = ref(false)
const copyMsg = ref('')
const safeAvatar = computed(() => sanitizeUrl(avatar.value))

onMounted(async () => { await loadProfile() })

async function loadProfile() {
  loading.value = true
  try {
    const p = await window.getMyProfile?.()
    if (p) {
      nickname.value = p.nickname || ''
      editNickname.value = p.nickname || ''
      displayId.value = String(p.display_id || p.id || '未分配')
      avatar.value = p.avatar || ''
      userId.value = p.id || ''
    }
  } catch (e) { console.warn('[ProfileTab] load failed:', e.message) }
  loading.value = false
}

async function saveNickname() {
  const nn = editNickname.value.trim()
  if (!nn) { window.showToast?.('昵称不能为空'); return }
  saving.value = true
  try {
    const ok = await window.updateProfile?.({ nickname: nn })
    if (ok) {
      nickname.value = nn
      window.showToast?.('昵称已修改')
    } else {
      window.showToast?.('修改失败，请重试')
    }
  } catch (e) { window.showToast?.('操作失败') }
  saving.value = false
}

async function copyId() {
  const text = displayId.value || userId.value || ''
  try {
    await navigator.clipboard.writeText(text)
    copyMsg.value = '已复制'
    setTimeout(() => { copyMsg.value = '' }, 1500)
  } catch { copyMsg.value = '复制失败' }
}
</script>

<template>
  <div class="profile-tab">
    <div v-if="loading" class="social-state">加载中...</div>
    <div v-else-if="!userId" class="social-state empty">
      <EmptyIllustration variant="calendar" label="请先登录" :size="88" />
    </div>
    <template v-else>
      <!-- 头像卡片 -->
      <div class="profile-card">
        <div class="profile-avatar-wrap">
          <img v-if="safeAvatar" :src="safeAvatar" class="profile-avatar-img" alt="">
          <span v-else class="avatar-placeholder large">{{ nickname[0] || '?' }}</span>
        </div>
        <div class="profile-name">{{ nickname || '未设置昵称' }}</div>
        <div class="profile-id">ID: {{ displayId }}</div>
        <button class="copy-btn" @click="copyId">{{ copyMsg || '复制我的 ID' }}</button>
      </div>

      <!-- 编辑昵称 -->
      <div class="edit-section">
        <div class="section-title">修改昵称</div>
        <div class="edit-row">
          <input v-model="editNickname" class="edit-input" placeholder="输入新昵称" maxlength="20" @keydown.enter="saveNickname">
          <button class="save-btn" :disabled="saving" @click="saveNickname">{{ saving ? '保存中...' : '保存' }}</button>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.profile-tab { padding: 8px 10px; }

.profile-card {
  display: flex; flex-direction: column; align-items: center;
  padding: 26px 18px 20px; gap: 8px;
  border-radius: 16px;
  background: color-mix(in srgb, var(--card) 75%, transparent);
  border: 1px solid var(--border);
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  box-shadow: var(--shadow-md);
}

.profile-avatar-wrap { margin-bottom: 4px; }
.profile-avatar-img { width: 76px; height: 76px; border-radius: 50%; object-fit: cover; border: 3px solid var(--accent, #9d8cff); box-shadow: 0 4px 16px color-mix(in srgb, var(--accent) 32%, transparent); }
.avatar-placeholder.large { width: 76px; height: 76px; border-radius: 50%; background: linear-gradient(135deg, var(--accent, #9d8cff), color-mix(in srgb, var(--accent, #9d8cff) 68%, #fff)); color: #fff; font-size: 30px; font-weight: 700; display: flex; align-items: center; justify-content: center; border: 3px solid color-mix(in srgb, var(--accent) 60%, transparent); box-shadow: 0 4px 16px color-mix(in srgb, var(--accent) 32%, transparent); }

.profile-name { font-size: 18px; font-weight: 700; color: var(--text, #333); }
.profile-id { font-size: 12px; color: var(--text3, #999); padding: 2px 10px; border-radius: 999px; background: var(--hover); font-variant-numeric: tabular-nums; }

.copy-btn { font-size: 12.5px; padding: 6px 18px; border-radius: 999px; border: 1px solid color-mix(in srgb, var(--accent) 40%, var(--border)); background: color-mix(in srgb, var(--accent) 10%, transparent); color: var(--accent, #9d8cff); cursor: pointer; font-weight: 600; transition: all .18s; margin-top: 4px; }
.copy-btn:hover { background: var(--accent, #9d8cff); color: #fff; }

.edit-section {
  padding: 14px; margin-top: 12px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--card) 75%, transparent);
  border: 1px solid var(--border);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
.section-title { font-size: 13px; font-weight: 600; color: var(--text2, #666); margin-bottom: 8px; }
.edit-row { display: flex; gap: 8px; }
.edit-input { flex: 1; font-size: 14px; padding: 8px 12px; border: 1px solid var(--border, #ddd); border-radius: 10px; outline: none; background: var(--card); color: var(--text, #333); box-sizing: border-box; transition: border-color .18s, box-shadow .18s; }
.edit-input:focus { border-color: var(--accent, #9d8cff); box-shadow: 0 0 0 3px var(--accent-ring, rgba(157,140,255,0.22)); }
.save-btn { font-size: 13px; padding: 8px 18px; border-radius: 10px; border: none; background: var(--accent, #9d8cff); color: #fff; cursor: pointer; font-weight: 600; white-space: nowrap; transition: opacity .15s, transform .15s; }
.save-btn:active { transform: scale(0.96); }
.save-btn:disabled { opacity: .55; cursor: not-allowed; }

.social-state { text-align: center; padding: 24px 10px; font-size: 13px; color: var(--text3, #999); }
</style>
