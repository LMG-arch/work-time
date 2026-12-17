<script setup>
import { ref, onMounted, nextTick, watch, onUnmounted, computed } from 'vue'
import EmptyIllustration from '../components/EmptyIllustration.vue'
import FriendsTab from '../components/FriendsTab.vue'
import ProfileTab from '../components/ProfileTab.vue'
import { DialogRoot, DialogPortal, DialogOverlay, DialogContent, DialogTitle, DialogClose } from 'reka-ui'
import { usePullToRefresh } from '../composables/usePullToRefresh.js'
import { sanitizeUrl } from '../utils.js'

// ===== Tab 管理 =====
const TABS = [
  { key: 'feed', label: '动态' },
  { key: 'friends', label: '好友' },
  { key: 'profile', label: '我的' },
]
const activeTab = ref('feed')

// ===== 下拉刷新（仅动态页顶部）=====
const feedScroll = ref(null)
function refreshFeed() {
  posts.value = []
  page.value = 0
  hasMore.value = true
  return loadPosts().then(() => checkFriendRequests())
}
const { pullDistance, refreshing } = usePullToRefresh(feedScroll, {
  threshold: 64,
  max: 96,
  onRefresh: refreshFeed,
})

// ===== 动态（Feed）逻辑 =====
const posts = ref([])
const loading = ref(false)
const hasMore = ref(true)
const page = ref(0)
const PAGE_SIZE = 10
const friendRequests = ref(0)
const myUserId = ref(null)
const getFns = () => ({
  getFeedPosts: window.getFeedPosts,
  getFriendRequests: window.getFriendRequests,
  createPost: window.createPost,
  updatePost: window.updatePost,
  toggleLike: window.toggleLike,
  addComment: window.addComment,
  getComments: window.getComments,
  uploadPostImage: window.uploadPostImage,
  deletePost: window.deletePost,
  getCurrentUserId: window.getCurrentUserId,
  getProfileByUserId: window.getProfileByUserId,
  showToast: window.showToast,
})

onMounted(() => {
  loadPosts()
  checkFriendRequests()
  window.getEffectiveUserId?.().then(id => { myUserId.value = id })
})
const refreshSocialFeedFn = () => { posts.value = []; page.value = 0; hasMore.value = true; loadPosts() }
const refreshFriendRequestsFn = () => checkFriendRequests()
window.__refreshSocialFeed = refreshSocialFeedFn
window.__refreshFriendRequests = refreshFriendRequestsFn

function safePreviewUrl(url) {
  if (!url) return ''
  const s = String(url)
  if (s.startsWith('blob:')) return s
  return sanitizeUrl(s)
}

function mapPost(p) {
  return {
    ...p,
    avatar: sanitizeUrl(p.profile?.avatar || ''),
    nickname: p.profile?.nickname || '匿名',
    createdAt: p.created_at ? formatRelativeTime(p.created_at) : '',
    imageUrl: sanitizeUrl(p.image_url || ''),
    likes: p.likeCount || 0,
    liked: p.liked || false,
    commentCount: p.commentCount || 0,
    comments: null,
    showComments: false,
    newComment: '',
  }
}

function formatRelativeTime(iso) {
  if (!iso) return ''
  const d = new Date(iso); const now = new Date(); const diff = now - d
  if (diff < 6e4) return '刚刚'
  if (diff < 36e5) return Math.floor(diff/6e4) + '分钟前'
  if (diff < 864e5) return Math.floor(diff/36e5) + '小时前'
  if (diff < 6048e5) return Math.floor(diff/864e5) + '天前'
  if (d.getFullYear() !== now.getFullYear()) return `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`
  return `${d.getMonth()+1}月${d.getDate()}日`
}

async function loadPosts() {
  if (loading.value || !hasMore.value) return
  loading.value = true
  try {
    const { getFeedPosts: feedFn } = getFns()
    if (!feedFn) { loading.value = false; return }
    const fresh = await feedFn(PAGE_SIZE, page.value * PAGE_SIZE)
    const mapped = (fresh || []).map(mapPost)
    posts.value = page.value === 0 ? mapped : [...posts.value, ...mapped]
    hasMore.value = mapped.length >= PAGE_SIZE
    page.value++
  } catch (e) { console.error('[SocialPage] loadPosts:', e) }
  loading.value = false
}

async function checkFriendRequests() {
  try {
    const { getFriendRequests: frFn } = getFns()
    if (!frFn) return
    const r = await frFn()
    friendRequests.value = (r || []).length
  } catch (e) { console.warn('[Social] Failed to load pending count:', e.message) }
}

function onScroll(e) {
  const el = e.target
  if (el.scrollHeight - el.scrollTop - el.clientHeight < 200) loadPosts()
}

// Post creation
const showPostModal = ref(false)
const postText = ref('')
const postImage = ref(null)
const postImageUrl = ref('')
const editingPost = ref(null)
const submitting = ref(false)

watch(postImage, (newVal, oldVal) => {
  if (oldVal && postImageUrl.value && postImageUrl.value.startsWith('blob:')) URL.revokeObjectURL(postImageUrl.value)
  postImageUrl.value = newVal ? URL.createObjectURL(newVal) : ''
})
onUnmounted(() => {
  if (postImageUrl.value && postImageUrl.value.startsWith('blob:')) URL.revokeObjectURL(postImageUrl.value)
  if (window.__refreshSocialFeed === refreshSocialFeedFn) delete window.__refreshSocialFeed
  if (window.__refreshFriendRequests === refreshFriendRequestsFn) delete window.__refreshFriendRequests
})

function openPostModal() { showPostModal.value = true; postText.value = ''; postImage.value = null; editingPost.value = null }
function closePostModal() { showPostModal.value = false; postImage.value = null; editingPost.value = null }
function clearImage() { postImage.value = null; postImageUrl.value = '' }
function openEditModal(post) {
  editingPost.value = post
  postText.value = post.content || ''
  postImage.value = null
  postImageUrl.value = post.imageUrl || ''
  showPostModal.value = true
}

function onImageSelect(e) {
  const file = e.target.files[0]
  if (!file) return
  if (file.size > 5 * 1024 * 1024) { window.showToast?.('图片不能超过5MB'); e.target.value = ''; return }
  postImage.value = file
}

async function submitPost() {
  if (submitting.value) return
  if (!postText.value.trim() && !postImage.value && !postImageUrl.value) { window.showToast?.('请输入内容或选择图片'); return }
  const { createPost: cpFn, updatePost: upPostFn, uploadPostImage: upImgFn } = getFns()
  if (!cpFn) { window.showToast?.('服务未连接'); return }
  submitting.value = true
  try {
    let imageUrl = ''
    if (postImage.value) {
      window.showToast?.('正在上传图片...')
      imageUrl = await upImgFn(postImage.value)
      // 上传失败则中断，避免静默降级为无图帖导致用户误以为带图发布成功
      if (!imageUrl) { window.showToast?.('图片上传失败，请重试'); return }
    }
    else if (postImageUrl.value) { imageUrl = postImageUrl.value }
    if (editingPost.value) {
      if (!upPostFn) { window.showToast?.('服务未连接'); return }
      const updated = await upPostFn(editingPost.value.id, postText.value.trim(), imageUrl)
      if (updated) { closePostModal(); window.__refreshSocialFeed?.(); window.showToast?.('动态已更新') }
      else { window.showToast?.('更新失败，请检查网络') }
    } else {
      const post = await cpFn(postText.value.trim(), imageUrl)
      if (post) { closePostModal(); window.__refreshSocialFeed?.(); window.showToast?.('动态已发布') }
      else { window.showToast?.('发布失败，请检查网络') }
    }
  } catch (e) { window.showToast?.(editingPost.value ? '更新失败' : '发布失败') }
  finally { submitting.value = false }
}

// Like/Unlike
async function toggleLike(postId) {
  const { toggleLike: tlFn } = getFns()
  if (!tlFn) return
  const liked = await tlFn(postId)
  if (liked === null) return // 防重锁命中，跳过 UI 更新（见 supabase/social.js toggleLike）
  const post = posts.value.find(p => p.id === postId)
  if (post) { post.liked = liked; post.likes = Math.max(0, (post.likes || 0) + (liked ? 1 : -1)) }
}

// Comments
async function loadComments(postId) {
  const { getComments: gcFn } = getFns()
  if (!gcFn) return []
  return await gcFn(postId) || []
}
async function addComment(postId, text) {
  if (!text.trim()) return
  const { addComment: acFn } = getFns()
  if (!acFn) return
  const res = await acFn(postId, text.trim())
  if (!res) { window.showToast?.('评论失败，请检查网络'); return } // 插入失败不虚增计数
  const post = posts.value.find(p => p.id === postId)
  if (post) { post.commentCount = (post.commentCount || 0) + 1; post.newComment = ''; post.comments = await loadComments(postId) }
}
async function toggleComments(post) {
  post.showComments = !post.showComments
  if (post.showComments && !post.comments) post.comments = await loadComments(post.id)
}

// Delete post
async function deletePost(postId) {
  if (!confirm('确定删除这条动态？')) return
  const { deletePost: dpFn } = getFns()
  if (!dpFn) return
  const ok = await dpFn(postId)
  if (ok) { posts.value = posts.value.filter(p => p.id !== postId); window.showToast?.('已删除') }
}
function isMyPost(post) {
  return myUserId.value && post.user_id === myUserId.value
}
</script>

<template>
  <div class="social-content">
    <!-- 顶部 Tab 栏 -->
    <div class="social-tab-bar">
      <div v-for="tab in TABS" :key="tab.key"
        class="social-tab" :class="{ active: activeTab === tab.key }"
        @click="activeTab = tab.key">
        {{ tab.label }}
        <span v-if="tab.key === 'friends' && friendRequests > 0" class="tab-badge">{{ friendRequests }}</span>
      </div>
    </div>

    <!-- 动态 Feed -->
    <template v-if="activeTab === 'feed'">
      <div class="social-header">
        <span></span>
        <button class="settings-action-btn btn-xs" @click="openPostModal">+ 发布</button>
      </div>

      <div class="social-scroll" ref="feedScroll" @scroll="onScroll">
        <div class="ptr-indicator" :style="{ height: (refreshing ? 48 : Math.min(pullDistance, 64)) + 'px', opacity: refreshing ? 1 : Math.min(1, pullDistance / 64) }">
          <span class="ptr-spinner" :class="{ spinning: refreshing }"></span>
          <span class="ptr-text">{{ refreshing ? '刷新中…' : (pullDistance >= 64 ? '释放刷新' : '下拉刷新') }}</span>
        </div>
        <div v-for="post in posts" :key="post.id" class="post-card" data-tilt data-tilt-max="5" data-tilt-lift="4">
          <div class="post-author-row">
            <div class="feed-avatar">
              <img v-if="post.avatar" :src="post.avatar" alt="">
              <span v-else>{{ post.nickname?.[0] || '?' }}</span>
            </div>
            <div class="post-meta">
              <div class="post-nickname">{{ post.nickname || '匿名' }}</div>
              <div class="post-time">{{ post.createdAt || '' }}</div>
            </div>
            <template v-if="isMyPost(post)">
              <span class="post-edit" @click="openEditModal(post)" title="编辑">✎</span>
              <span class="post-delete" @click="deletePost(post.id)" title="删除">&times;</span>
            </template>
          </div>
          <div v-if="post.content" class="post-text">{{ post.content }}</div>
          <img v-if="post.imageUrl" :src="post.imageUrl" class="post-image" alt="">
          <div class="post-actions">
            <span class="post-action" :class="{ 'is-liked': post.liked }" @click="toggleLike(post.id)">👍 {{ post.likes || 0 }}</span>
            <span class="post-action" @click="toggleComments(post)">💬 {{ post.commentCount || 0 }}</span>
          </div>
          <div v-if="post.showComments" class="post-comments">
            <div v-if="post.comments && post.comments.length > 0">
              <div v-for="c in post.comments" :key="c.id" class="comment-item"><strong>{{ c.profile?.nickname || '匿名' }}:</strong> {{ c.content }}</div>
            </div>
            <div v-else class="comment-empty">暂无评论</div>
            <div class="comment-input-row">
              <input type="text" v-model="post.newComment" class="comment-input" placeholder="写评论..." @keydown.enter="addComment(post.id, post.newComment)">
              <button class="comment-send" @click="addComment(post.id, post.newComment)">发送</button>
            </div>
          </div>
        </div>
        <div v-if="loading" class="social-state">加载中...</div>
        <div v-if="!hasMore && posts.length > 0" class="social-state end">没有更多了</div>
        <div v-if="!loading && posts.length === 0" class="social-state empty"><EmptyIllustration variant="calendar" label="暂无动态" :size="108" /></div>
      </div>
    </template>

    <!-- 好友 -->
    <div v-else-if="activeTab === 'friends'" class="social-scroll">
      <FriendsTab />
    </div>

    <!-- 个人 -->
    <div v-else-if="activeTab === 'profile'" class="social-scroll">
      <ProfileTab />
    </div>

    <!-- Post Modal -->
    <DialogRoot v-model:open="showPostModal" @update:open="v => showPostModal = v">
      <DialogPortal>
        <DialogOverlay class="dialog-overlay" />
        <DialogContent class="dialog-content" @interact-outside="closePostModal">
          <DialogTitle class="dialog-title">{{ editingPost ? '编辑动态' : '发布动态' }}</DialogTitle>
          <textarea v-model="postText" placeholder="分享你的心情..." rows="4" class="post-textarea"></textarea>
          <div v-if="postImage || safePreviewUrl(postImageUrl)" class="post-image-preview">
            <img :src="safePreviewUrl(postImageUrl)" class="post-image-preview-img" alt="">
            <span class="post-image-remove" @click="clearImage">&times;</span>
          </div>
          <div><label class="post-add-image">📷 图片<input type="file" accept="image/*" @change="onImageSelect"></label></div>
          <div class="modal-actions">
            <DialogClose class="modal-btn cancel">取消</DialogClose>
            <button class="modal-btn confirm" :disabled="submitting" @click="submitPost">{{ submitting ? '提交中...' : (editingPost ? '保存' : '发布') }}</button>
          </div>
        </DialogContent>
      </DialogPortal>
    </DialogRoot>
  </div>
</template>

<style scoped>
/* ===== 布局：tab 栏固定 + 内容区独立滚动 ===== */
.social-content { display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden; }

/* ===== Tab 栏（现代胶囊分段） ===== */
.social-tab-bar {
  display: flex; gap: 4px; padding: 4px; margin: 4px 10px 4px;
  border-radius: 12px;
  background: var(--hover, rgba(0,0,0,0.05));
  border: 1px solid var(--border, rgba(0,0,0,0.08));
  flex-shrink: 0;
}
.social-tab {
  flex: 1; text-align: center; padding: 7px 0; font-size: 13.5px; font-weight: 500;
  color: var(--text2, #666); cursor: pointer; position: relative; border-radius: 9px;
  transition: color .2s, background .2s, box-shadow .2s; user-select: none; -webkit-tap-highlight-color: transparent;
}
.social-tab.active {
  color: #fff; font-weight: 600;
  background: var(--accent, #9d8cff);
  box-shadow: 0 3px 10px color-mix(in srgb, var(--accent) 34%, transparent);
}
.tab-badge { display: inline-flex; align-items: center; justify-content: center; min-width: 16px; height: 16px; padding: 0 5px; font-size: 10px; font-weight: 700; border-radius: 999px; background: #e53935; color: #fff; margin-left: 4px; vertical-align: middle; }

/* 保持原有样式并修复暗黑/星海变量 */
.social-header { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px 4px; flex-shrink: 0; }
.social-title { font-size: 17px; font-weight: 700; color: var(--text, #333); }
.social-header-actions { display: flex; align-items: center; gap: 8px; }
.friend-req-badge { font-size: 12px; color: #e53935; cursor: pointer; font-weight: 600; padding: 2px 6px; background: rgba(229,57,53,0.08); border-radius: 8px; }
.btn-xs { font-size: 13px; padding: 6px 14px; border-radius: 999px; border: none; background: var(--accent, #9d8cff); color: #fff; cursor: pointer; font-weight: 600; box-shadow: 0 3px 10px color-mix(in srgb, var(--accent) 30%, transparent); transition: transform .15s, opacity .15s; }
.btn-xs:active { transform: scale(0.95); }

.social-scroll { overflow-y: auto; flex: 1; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; padding: 0 0 10px; }

/* 下拉刷新指示器 */
.ptr-indicator { display: flex; align-items: center; justify-content: center; gap: 8px; overflow: hidden; color: var(--text3, #999); font-size: 12px; }
.ptr-spinner { width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--border, #ddd); border-top-color: var(--accent, #9d8cff); }
.ptr-spinner.spinning { animation: ptr-spin 0.7s linear infinite; }
@keyframes ptr-spin { to { transform: rotate(360deg); } }

.post-card { margin: 10px 10px; padding: 14px; border-radius: 16px; background: color-mix(in srgb, var(--card) 75%, transparent); border: 1px solid var(--border); transition: transform .2s, box-shadow .2s; }
.post-author-row { display: flex; align-items: center; gap: 10px; }
.feed-avatar { width: 38px; height: 38px; border-radius: 50%; overflow: hidden; flex-shrink: 0; background: linear-gradient(135deg, var(--accent,#9d8cff), color-mix(in srgb, var(--accent,#9d8cff) 65%, #fff)); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 16px; font-weight: 600; box-shadow: 0 2px 8px color-mix(in srgb, var(--accent) 26%, transparent); }
.feed-avatar img { width: 100%; height: 100%; object-fit: cover; }
.post-meta { flex: 1; min-width: 0; }
.post-nickname { font-size: 14px; font-weight: 600; color: var(--text, #333); }
.post-time { font-size: 11px; color: var(--text3, #999); margin-top: 1px; }
.post-delete { font-size: 18px; color: var(--text3, #aaa); cursor: pointer; padding: 2px 4px; line-height: 1; transition: color .15s; }
.post-delete:hover { color: #e53935; }
.post-edit { font-size: 15px; color: var(--text3, #aaa); cursor: pointer; padding: 2px 6px; line-height: 1; transition: color .15s; }
.post-edit:hover { color: var(--accent, #9d8cff); }
.post-text { margin-top: 10px; font-size: 14px; line-height: 1.6; color: var(--text, #333); word-break: break-word; white-space: pre-wrap; }
.post-image { width: 100%; border-radius: 12px; margin-top: 10px; display: block; border: 1px solid var(--border); }
.post-actions { display: flex; gap: 10px; margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--border, rgba(0,0,0,0.06)); }
.post-action { font-size: 12.5px; color: var(--text2, #888); cursor: pointer; user-select: none; padding: 4px 12px; border-radius: 999px; background: var(--hover); transition: all .18s; }
.post-action:hover { color: var(--accent, #9d8cff); }
.post-action.is-liked { color: var(--accent, #9d8cff); background: color-mix(in srgb, var(--accent) 16%, transparent); font-weight: 600; }
.post-comments { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--border, rgba(0,0,0,0.06)); }
.comment-item { font-size: 13px; padding: 4px 0; color: var(--text2, #666); line-height: 1.5; }
.comment-item strong { color: var(--text, #333); }
.comment-empty { font-size: 12px; color: var(--text3, #aaa); padding: 6px 0; }
.comment-input-row { display: flex; gap: 8px; margin-top: 8px; }
.comment-input { flex: 1; font-size: 13px; padding: 7px 12px; border: 1px solid var(--border, #ddd); border-radius: 10px; outline: none; background: var(--card); color: var(--text, #333); box-sizing: border-box; transition: border-color .18s, box-shadow .18s; }
.comment-input:focus { border-color: var(--accent, #9d8cff); box-shadow: 0 0 0 3px var(--accent-ring, rgba(157,140,255,0.22)); }
.comment-send { font-size: 13px; padding: 7px 14px; border-radius: 10px; border: none; background: var(--accent, #9d8cff); color: #fff; cursor: pointer; font-weight: 600; white-space: nowrap; }

.social-state { text-align: center; padding: 24px 10px; font-size: 13px; color: var(--text3, #999); }
.social-state.end { color: var(--text3, #aaa); font-size: 12px; }

/* Post Modal */
.dialog-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.48); z-index: 100; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
.dialog-content { background: var(--surface-elevated, var(--card, #fff)); border: 1px solid var(--border); border-radius: 16px; padding: 20px; width: calc(100vw - 40px); max-width: 380px; box-shadow: 0 18px 48px rgba(0,0,0,.28); z-index: 101; }
.dialog-title { font-size: 16px; font-weight: 600; margin-bottom: 12px; color: var(--text, #333); }
.post-textarea { width: 100%; min-height: 88px; resize: vertical; border: 1px solid var(--border, #ddd); border-radius: 10px; padding: 10px 12px; font-size: 14px; font-family: inherit; background: var(--card); color: var(--text, #333); box-sizing: border-box; outline: none; transition: border-color .18s, box-shadow .18s; }
.post-textarea:focus { border-color: var(--accent, #9d8cff); box-shadow: 0 0 0 3px var(--accent-ring, rgba(157,140,255,0.22)); }
.post-image-preview { margin-top: 10px; position: relative; }
.post-image-preview-img { max-width: 100%; border-radius: 10px; display: block; border: 1px solid var(--border); }
.post-image-remove { position: absolute; top: 6px; right: 6px; width: 26px; height: 26px; border-radius: 50%; background: rgba(0,0,0,.58); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 14px; }
.post-add-image { display: inline-flex; align-items: center; gap: 4px; padding: 6px 12px; border-radius: 9px; border: 1px dashed var(--border, #ddd); color: var(--text2, #888); cursor: pointer; font-size: 13px; margin-top: 8px; transition: all .18s; }
.post-add-image:hover { border-color: var(--accent, #9d8cff); color: var(--accent, #9d8cff); background: var(--accent-soft); }
.post-add-image input { display: none; }
.modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }
.modal-btn { font-size: 13px; padding: 8px 18px; border-radius: 10px; border: none; cursor: pointer; font-weight: 600; }
.modal-btn.cancel { background: transparent; color: var(--text2, #888); border: 1px solid var(--border, #ddd); }
.modal-btn.confirm { background: var(--accent, #9d8cff); color: #fff; }
.modal-btn.confirm:disabled { opacity: 0.6; cursor: not-allowed; }
</style>
