// src/composables/usePullToRefresh.js
// 顶部下拉刷新：仅在滚动容器处于顶部（scrollTop<=0）时，向下拖拽超过阈值触发 onRefresh。
// 使用 touch 事件并以 passive:false 以便必要时 preventDefault，避免与页面原生回弹冲突。
import { ref, watch, onBeforeUnmount } from 'vue'

export function usePullToRefresh(targetRef, options = {}) {
  const {
    threshold = 64,
    max = 96,
    resistance = 0.5,
    onRefresh,
  } = options

  const pullDistance = ref(0)
  const refreshing = ref(false)

  let startY = null
  let active = false
  let touchId = null
  let el = null
  let unmounted = false

  function findTouch(list, id) {
    if (!list) return null
    for (let i = 0; i < list.length; i++) {
      if (list[i].identifier === id) return list[i]
    }
    return null
  }

  function onTouchStart(e) {
    if (!el || refreshing.value) return
    if (!e.touches || e.touches.length !== 1) return
    if (el.scrollTop > 0) return
    const t = e.touches[0]
    touchId = t.identifier
    startY = t.clientY
    active = true
  }

  function onTouchMove(e) {
    if (!active || startY == null || refreshing.value) return
    if (!e.touches || e.touches.length !== 1) {
      onTouchCancel()
      return
    }
    const t = findTouch(e.touches, touchId)
    if (!t) return
    const d = t.clientY - startY
    if (d <= 0 || el.scrollTop > 0) {
      pullDistance.value = 0
      if (d <= 0) { active = false; touchId = null }
      return
    }
    if (e.cancelable) e.preventDefault()
    pullDistance.value = Math.min(max, d * resistance)
  }

  function onTouchEnd(e) {
    if (!active) return
    if (e && e.changedTouches && touchId != null && !findTouch(e.changedTouches, touchId)) return
    active = false
    touchId = null
    startY = null
    if (refreshing.value) return
    if (pullDistance.value >= threshold) {
      refreshing.value = true
      pullDistance.value = Math.min(threshold, max)
      Promise.resolve()
        .then(() => onRefresh && onRefresh())
        .catch(() => { /* noop */ })
        .finally(() => {
          if (unmounted) return
          refreshing.value = false
          pullDistance.value = 0
        })
    } else {
      pullDistance.value = 0
    }
  }

  function onTouchCancel() {
    if (!active) return
    active = false
    touchId = null
    startY = null
    if (!refreshing.value) pullDistance.value = 0
  }

  function detach(node) {
    if (!node) return
    node.removeEventListener('touchstart', onTouchStart)
    node.removeEventListener('touchmove', onTouchMove)
    node.removeEventListener('touchend', onTouchEnd)
    node.removeEventListener('touchcancel', onTouchCancel)
  }

  watch(targetRef, (node) => {
    if (el && el !== node) {
      detach(el)
      el = null
      onTouchCancel()
    }
    if (node && el !== node) {
      el = node
      node.addEventListener('touchstart', onTouchStart, { passive: true })
      node.addEventListener('touchmove', onTouchMove, { passive: false })
      node.addEventListener('touchend', onTouchEnd, { passive: true })
      node.addEventListener('touchcancel', onTouchCancel, { passive: true })
    }
  }, { immediate: true })

  onBeforeUnmount(() => {
    unmounted = true
    if (el) {
      detach(el)
      el = null
    }
  })

  return { pullDistance, refreshing }
}
